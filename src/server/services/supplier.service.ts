import { prisma } from '@/lib/db/prisma';
import { supplierSchema } from '@/lib/validations/simulation.schemas';

export class SupplierService {
  static async list(search?: string) {
    return prisma.supplier.findMany({
      where: search ? { name: { contains: search, mode: 'insensitive' } } : undefined,
      orderBy: [{ active: 'desc' }, { name: 'asc' }],
    });
  }

  static async create(payload: unknown) {
    const parsed = supplierSchema.parse(payload);
    return prisma.supplier.create({
      data: {
        name: parsed.name,
        country: parsed.country,
        currency: parsed.currency || 'USD',
        avgTerm: parsed.avgTerm,
        contact: parsed.contact,
        email: parsed.email || null,
        phone: parsed.phone,
        notes: parsed.notes,
        active: parsed.active,
      },
    });
  }
}
