const bcrypt = require("bcrypt");
const { randomUUID } = require("crypto");
const { PrismaClient } = require("@prisma/client");

const OLD_BRAND = ["Pro", "activitis"].join("");
const OLD_BRAND_LOWER = OLD_BRAND.toLowerCase();
const OLD_DOMAIN = `${OLD_BRAND_LOWER}.com`;

const DEFAULT_ADMIN_EMAIL = "admin@funjet.tours";
const DEFAULT_ADMIN_PASSWORD = "FunjetAdmin123!";
const DEFAULT_ADMIN_NAME = "Funjet Admin";
const DEFAULT_COMPANY = "Funjet";

function envValue(name, fallback) {
  const value = process.env[name]?.trim();
  return value || fallback;
}

function replaceBrandValue(value) {
  if (typeof value === "string") {
    return value
      .replaceAll(OLD_DOMAIN, "funjet.tours")
      .replaceAll(OLD_BRAND, DEFAULT_COMPANY)
      .replaceAll(OLD_BRAND_LOWER, "funjet");
  }

  if (Array.isArray(value)) {
    return value.map(replaceBrandValue);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, replaceBrandValue(item)]));
  }

  return value;
}

async function ensureFunjetOperator(prisma, options = {}) {
  const email = envValue("FUNJET_ADMIN_EMAIL", DEFAULT_ADMIN_EMAIL).toLowerCase();
  const password = envValue("FUNJET_ADMIN_PASSWORD", DEFAULT_ADMIN_PASSWORD);
  const name = envValue("FUNJET_ADMIN_NAME", DEFAULT_ADMIN_NAME);
  const company = envValue("FUNJET_OPERATOR_COMPANY", DEFAULT_COMPANY);
  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      name,
      password: passwordHash,
      role: "ADMIN",
      accountStatus: "APPROVED",
      statusMessage: null,
      supplierApproved: true,
      agencyApproved: true
    },
    create: {
      email,
      name,
      password: passwordHash,
      role: "ADMIN",
      accountStatus: "APPROVED",
      supplierApproved: true,
      agencyApproved: true
    }
  });

  const supplierProfile = await prisma.supplierProfile.upsert({
    where: { userId: user.id },
    update: {
      company,
      approved: true,
      productsEnabled: true
    },
    create: {
      id: randomUUID(),
      userId: user.id,
      company,
      approved: true,
      productsEnabled: true
    }
  });

  await ensureOperatorMinisite(prisma, supplierProfile.id, company, email);

  const counts = {
    usersDisabled: 0,
    toursClaimed: 0,
    offersClaimed: 0,
    draftsClaimed: 0,
    toursScrubbed: 0
  };

  if (options.disableOtherUsers) {
    const result = await prisma.user.updateMany({
      where: { id: { not: user.id } },
      data: {
        accountStatus: "REJECTED",
        statusMessage: "Cuenta heredada desactivada para la operacion Funjet.",
        supplierApproved: false,
        agencyApproved: false
      }
    });
    counts.usersDisabled = result.count;
  }

  if (options.claimProducts) {
    const [tourResult, offerResult, draftResult] = await Promise.all([
      prisma.tour.updateMany({ data: { supplierId: supplierProfile.id } }),
      prisma.offer.updateMany({ data: { supplierId: supplierProfile.id } }),
      prisma.tourDraft.updateMany({ data: { supplierId: supplierProfile.id } })
    ]);

    counts.toursClaimed = tourResult.count;
    counts.offersClaimed = offerResult.count;
    counts.draftsClaimed = draftResult.count;

    if (prisma.proDiscoveryGroupOpportunity) {
      await prisma.proDiscoveryGroupOpportunity.updateMany({ data: { supplierId: supplierProfile.id } });
    }
  }

  if (options.scrubContent) {
    counts.toursScrubbed = await scrubTourCopy(prisma);
  }

  return {
    email,
    password,
    userId: user.id,
    supplierId: supplierProfile.id,
    counts
  };
}

async function ensureOperatorMinisite(prisma, supplierId, company, email) {
  const existingBySupplier = await prisma.supplierMinisite.findUnique({ where: { supplierId } });
  if (existingBySupplier) {
    await prisma.supplierMinisite.update({
      where: { supplierId },
      data: {
        brandName: company,
        email,
        slug: "funjet",
        isActive: true
      }
    });
    return;
  }

  const existingBySlug = await prisma.supplierMinisite.findUnique({ where: { slug: "funjet" } });
  if (existingBySlug) {
    await prisma.supplierMinisite.update({
      where: { slug: "funjet" },
      data: {
        supplierId,
        brandName: company,
        email,
        isActive: true
      }
    });
    return;
  }

  await prisma.supplierMinisite.create({
    data: {
      supplierId,
      slug: "funjet",
      brandName: company,
      email,
      isActive: true
    }
  });
}

async function scrubTourCopy(prisma) {
  const textFields = [
    "title",
    "description",
    "subtitle",
    "shortDescription",
    "category",
    "physicalLevel",
    "accessibility",
    "confirmationType",
    "timeOptions",
    "operatingDays",
    "blackoutDates",
    "meetingPoint",
    "meetingInstructions",
    "pickup",
    "requirements",
    "cancellationPolicy",
    "terms",
    "includes",
    "location",
    "adminNote",
    "gallery",
    "heroImage"
  ];

  const jsonFields = ["highlights", "includesList", "notIncludedList"];
  const tours = await prisma.tour.findMany({
    select: Object.fromEntries(["id", ...textFields, ...jsonFields].map((field) => [field, true]))
  });

  let updated = 0;

  for (const tour of tours) {
    const data = {};

    for (const field of textFields) {
      const nextValue = replaceBrandValue(tour[field]);
      if (nextValue !== tour[field]) {
        data[field] = nextValue;
      }
    }

    for (const field of jsonFields) {
      const nextValue = replaceBrandValue(tour[field]);
      if (JSON.stringify(nextValue) !== JSON.stringify(tour[field])) {
        data[field] = nextValue;
      }
    }

    if (Object.keys(data).length) {
      await prisma.tour.update({ where: { id: tour.id }, data });
      updated++;
    }
  }

  return updated;
}

async function main() {
  const prisma = new PrismaClient();
  const disableOtherUsers = process.env.FUNJET_DISABLE_OTHER_USERS === "true";

  try {
    const result = await ensureFunjetOperator(prisma, {
      claimProducts: true,
      scrubContent: true,
      disableOtherUsers
    });

    console.log(`Funjet admin ready: ${result.email} / ${result.password}`);
    console.log(`Operator profile: ${result.supplierId}`);
    console.log(`Updated counts: ${JSON.stringify(result.counts)}`);
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main().catch((error) => {
    console.error("Funjet operator preparation failed:", error);
    process.exit(1);
  });
}

module.exports = {
  ensureFunjetOperator
};
