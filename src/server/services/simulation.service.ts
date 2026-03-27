import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db/prisma';
import { simulationSchema } from '@/lib/validations/simulation.schemas';
import { calculateSimulation, type NcmRule } from '@/domain/simulation/simulation-engine';

const decimal = (value: number) => new Prisma.Decimal(value);

export class SimulationService {
  static async list() {
    return prisma.simulation.findMany({
      include: { items: true, result: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async getById(id: string) {
    const simulation = await prisma.simulation.findUnique({
      where: { id },
      include: { items: { include: { supplier: true } }, result: true },
    });
    if (!simulation) throw new Error('Simulação não encontrada.');
    return simulation;
  }

  static async create(payload: unknown, userId: string) {
    const parsed = simulationSchema.parse(payload);

    const ncmRows = await prisma.ncmRule.findMany({ where: { active: true } });
    const ncmMap: Record<string, NcmRule> = Object.fromEntries(
      ncmRows.map((row) => [row.code.replace(/\D/g, ''), {
        ii: Number(row.iiRate),
        ipi: Number(row.ipiRate),
        pis: Number(row.pisRate),
        cofins: Number(row.cofinsRate),
        icms: Number(row.icmsRate),
      }]),
    );

    const result = calculateSimulation(parsed, ncmMap);

    const created = await prisma.simulation.create({
      data: {
        numberDi: parsed.numberDi,
        exchangeDate: parsed.exchangeDate ? new Date(parsed.exchangeDate) : null,
        diDate: parsed.diDate ? new Date(parsed.diDate) : null,
        invoiceNumber: parsed.invoiceNumber,
        modal: parsed.modal,
        currency: parsed.currency,
        exchangeRemittance: decimal(parsed.exchangeRemittance),
        exchangeDi: decimal(parsed.exchangeDi),
        exchangeFreight: decimal(parsed.exchangeFreight),
        freightValue: decimal(parsed.freightValue),
        insuranceValue: decimal(parsed.insuranceValue),
        afrmmValue: decimal(parsed.afrmmValue),
        localExpenses: decimal(parsed.localExpenses),
        useNcmTable: parsed.useNcmTable,
        applyIi: parsed.applyIi,
        applyIpi: parsed.applyIpi,
        applyPis: parsed.applyPis,
        applyCofins: parsed.applyCofins,
        applyIcms: parsed.applyIcms,
        defaultIiRate: decimal(parsed.defaultRates.ii),
        defaultIpiRate: decimal(parsed.defaultRates.ipi),
        defaultPisRate: decimal(parsed.defaultRates.pis),
        defaultCofinsRate: decimal(parsed.defaultRates.cofins),
        defaultIcmsRate: decimal(parsed.defaultRates.icms),
        icmsReductionRate: decimal(parsed.icmsReductionRate),
        status: 'SIMULATED',
        userId,
        items: {
          create: parsed.items.map((item) => ({
            description: item.description,
            sku: item.sku,
            supplierId: item.supplierId,
            ncmCode: item.ncmCode,
            quantity: decimal(item.quantity),
            unit: item.unit || 'UN',
            unitForeignCost: decimal(item.unitForeignCost),
            saleUnitPrice: item.saleUnitPrice != null ? decimal(item.saleUnitPrice) : null,
            unitWeight: item.unitWeight != null ? decimal(item.unitWeight) : null,
            unitVolume: item.unitVolume != null ? decimal(item.unitVolume) : null,
            notes: item.notes,
          })),
        },
        result: {
          create: {
            totalCost: decimal(result.totals.totalCost),
            totalRevenue: decimal(result.totals.totalRevenue),
            totalProfit: decimal(result.totals.totalProfit),
            totalMargin: decimal(result.totals.totalMargin),
            totalIi: decimal(result.totals.totalIi),
            totalIpi: decimal(result.totals.totalIpi),
            totalPis: decimal(result.totals.totalPis),
            totalCofins: decimal(result.totals.totalCofins),
            totalIcms: decimal(result.totals.totalIcms),
            memoryJson: result as Prisma.InputJsonValue,
          },
        },
      },
      include: { items: true, result: true },
    });

    return { simulation: created, result };
  }
}
