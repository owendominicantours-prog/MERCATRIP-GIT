const { PrismaClient } = require("@prisma/client");
const { ensureFunjetOperator } = require("../scripts/funjet-operator");

const prisma = new PrismaClient();

async function main() {
  const result = await ensureFunjetOperator(prisma, {
    claimProducts: false,
    scrubContent: false,
    disableOtherUsers: false
  });

  console.log(`Admin account is ready: ${result.email} / ${result.password}`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
