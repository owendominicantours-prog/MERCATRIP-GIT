#!/usr/bin/env node
const { PrismaClient } = require("@prisma/client");
const { ensureFunjetOperator } = require("./funjet-operator");

const prisma = new PrismaClient();

async function main() {
  const result = await ensureFunjetOperator(prisma, {
    claimProducts: true,
    scrubContent: false,
    disableOtherUsers: false
  });

  console.log(`Operator profile linked to Funjet admin: ${result.supplierId}`);
}

main()
  .catch((error) => {
    console.error("Error linking operator profile:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
