import { prisma } from '@/lib/db/prisma';
import { ncmRuleSchema } from '@/lib/validations/simulation.schemas';

export class NcmService {
  static async list(search?: string) {
    return prisma.ncmRule.findMany({
      where: search
        ? { OR: [{ code: { contains: search } }, { description: { contains: search, mode: 'insensitive' } }] }
        : undefined,
      orderBy: [{ active: 'desc' }, { code: 'asc' }],
    });
  }

  static async create(payload: unknown) {
    const parsed = ncmRuleSchema.parse(payload);
    return prisma.ncmRule.create({
      data: {
        code: parsed.code.replace(/\D/g, ''),
        description: parsed.description,
        iiRate: parsed.iiRate,
        ipiRate: parsed.ipiRate,
        pisRate: parsed.pisRate,
        cofinsRate: parsed.cofinsRate,
        icmsRate: parsed.icmsRate,
        fiscalNote: parsed.fiscalNote,
        validFrom: parsed.validFrom ? new Date(parsed.validFrom) : null,
        validTo: parsed.validTo ? new Date(parsed.validTo) : null,
        active: parsed.active,
      },
    });
  }
}
