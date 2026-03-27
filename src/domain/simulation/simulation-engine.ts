export type NcmRule = {
  ii: number;
  ipi: number;
  pis: number;
  cofins: number;
  icms: number;
};

export type SimulationInput = {
  numberDi?: string;
  exchangeDate?: string;
  diDate?: string;
  invoiceNumber?: string;
  modal?: string;
  currency: string;
  exchangeRemittance: number;
  exchangeDi: number;
  exchangeFreight: number;
  freightValue: number;
  insuranceValue: number;
  afrmmValue: number;
  localExpenses: number;
  useNcmTable: boolean;
  applyIi: boolean;
  applyIpi: boolean;
  applyPis: boolean;
  applyCofins: boolean;
  applyIcms: boolean;
  defaultRates: { ii: number; ipi: number; pis: number; cofins: number; icms: number };
  icmsReductionRate: number;
  items: Array<{
    description: string;
    ncmCode?: string;
    quantity: number;
    unitForeignCost: number;
    saleUnitPrice?: number;
  }>;
};

function round(value: number, precision = 2) {
  const factor = 10 ** precision;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function calculateSimulation(input: SimulationInput, ncmRules: Record<string, NcmRule>) {
  const totalForeignCost = input.items.reduce((sum, item) => sum + item.quantity * item.unitForeignCost, 0);
  const totalFreightBrl = input.freightValue * input.exchangeFreight;
  const totalInsuranceBrl = input.insuranceValue * input.exchangeFreight;

  const items = input.items.map((item) => {
    const totalItemForeignCost = item.quantity * item.unitForeignCost;
    const participationFactor = totalForeignCost > 0 ? totalItemForeignCost / totalForeignCost : 0;
    const freightAllocated = totalFreightBrl * participationFactor;
    const insuranceAllocated = totalInsuranceBrl * participationFactor;
    const afrmmAllocated = input.afrmmValue * participationFactor;
    const localExpensesAllocated = input.localExpenses * participationFactor;
    const merchandiseBrl = totalItemForeignCost * input.exchangeRemittance;
    const customsBase = totalItemForeignCost * input.exchangeDi + freightAllocated + insuranceAllocated;

    const fallback = input.defaultRates;
    const rule = input.useNcmTable && item.ncmCode ? ncmRules[item.ncmCode] : undefined;

    const iiRate = input.applyIi ? rule?.ii ?? fallback.ii : 0;
    const ipiRate = input.applyIpi ? rule?.ipi ?? fallback.ipi : 0;
    const pisRate = input.applyPis ? rule?.pis ?? fallback.pis : 0;
    const cofinsRate = input.applyCofins ? rule?.cofins ?? fallback.cofins : 0;
    const icmsRate = input.applyIcms ? Math.max(0, (rule?.icms ?? fallback.icms) - input.icmsReductionRate) : 0;

    const ii = customsBase * iiRate;
    const ipi = (customsBase + ii) * ipiRate;
    const pis = customsBase * pisRate;
    const cofins = customsBase * cofinsRate;
    const subtotal = merchandiseBrl + freightAllocated + insuranceAllocated + afrmmAllocated + localExpensesAllocated + ii + ipi + pis + cofins;
    const icms = subtotal * icmsRate;
    const totalCost = subtotal + icms;
    const revenue = (item.saleUnitPrice ?? 0) * item.quantity;
    const profit = revenue - totalCost;
    const margin = revenue > 0 ? profit / revenue : 0;

    return {
      description: item.description,
      ncmCode: item.ncmCode,
      quantity: item.quantity,
      unitCost: round(totalCost / item.quantity, 4),
      totalCost: round(totalCost, 2),
      revenue: round(revenue, 2),
      profit: round(profit, 2),
      margin: round(margin, 6),
      ii: round(ii, 2),
      ipi: round(ipi, 2),
      pis: round(pis, 2),
      cofins: round(cofins, 2),
      icms: round(icms, 2),
    };
  });

  const totals = items.reduce(
    (acc, item) => {
      acc.totalCost += item.totalCost;
      acc.totalRevenue += item.revenue;
      acc.totalProfit += item.profit;
      acc.totalIi += item.ii;
      acc.totalIpi += item.ipi;
      acc.totalPis += item.pis;
      acc.totalCofins += item.cofins;
      acc.totalIcms += item.icms;
      return acc;
    },
    {
      totalCost: 0,
      totalRevenue: 0,
      totalProfit: 0,
      totalMargin: 0,
      totalIi: 0,
      totalIpi: 0,
      totalPis: 0,
      totalCofins: 0,
      totalIcms: 0,
    },
  );

  totals.totalCost = round(totals.totalCost, 2);
  totals.totalRevenue = round(totals.totalRevenue, 2);
  totals.totalProfit = round(totals.totalProfit, 2);
  totals.totalIi = round(totals.totalIi, 2);
  totals.totalIpi = round(totals.totalIpi, 2);
  totals.totalPis = round(totals.totalPis, 2);
  totals.totalCofins = round(totals.totalCofins, 2);
  totals.totalIcms = round(totals.totalIcms, 2);
  totals.totalMargin = totals.totalRevenue > 0 ? round(totals.totalProfit / totals.totalRevenue, 6) : 0;

  return { items, totals };
}
