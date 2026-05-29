const { PrismaClient } = require("@prisma/client");
const { ensureFunjetOperator } = require("./funjet-operator");

const prisma = new PrismaClient();

async function main() {
  const result = await ensureFunjetOperator(prisma, {
    claimProducts: false,
    scrubContent: false,
    disableOtherUsers: false
  });

  console.log(`Supplier mode is merged into the Funjet admin: ${result.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
