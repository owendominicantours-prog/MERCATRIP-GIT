const { PrismaClient } = require("@prisma/client");
const { ensureFunjetOperator } = require("./funjet-operator");

const prisma = new PrismaClient();

async function main() {
  const result = await ensureFunjetOperator(prisma, {
    claimProducts: true,
    scrubContent: true,
    disableOtherUsers: true
  });

  console.log(`Funjet single-admin operator seed ready: ${result.email}`);
  console.log(`Updated counts: ${JSON.stringify(result.counts)}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
