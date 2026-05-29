import { prisma } from "@/lib/prisma";
import { randomUUID } from "crypto";
import { FUNJET_NAME } from "@/lib/seo";

export async function ensureSupplierProfile(userId: string, companyName?: string) {
  const existing = await prisma.supplierProfile.findUnique({ where: { userId } });
  if (existing) {
    await prisma.supplierProfile.update({
      where: { userId },
      data: { company: companyName || existing.company || FUNJET_NAME, approved: true, productsEnabled: true }
    });
    return existing;
  }
  return prisma.supplierProfile.create({
    data: {
      id: randomUUID(),
      userId,
      company: companyName || FUNJET_NAME,
      approved: true,
      productsEnabled: true
    }
  });
}
