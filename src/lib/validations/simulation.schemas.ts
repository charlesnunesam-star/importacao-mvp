import { z } from 'zod';

export const simulationItemSchema = z.object({
  description: z.string().min(1),
  sku: z.string().optional(),
  supplierId: z.string().optional(),
  ncmCode: z.string().optional(),
  quantity: z.number().positive(),
  unit: z.string().optional(),
  unitForeignCost: z.number().min(0),
  saleUnitPrice: z.number().min(0).optional(),
  unitWeight: z.number().min(0).optional(),
  unitVolume: z.number().min(0).optional(),
  notes: z.string().optional(),
});

export const simulationSchema = z.object({
  numberDi: z.string().optional(),
  exchangeDate: z.string().optional(),
  diDate: z.string().optional(),
  invoiceNumber: z.string().optional(),
  modal: z.string().optional(),
  currency: z.string().min(1),
  exchangeRemittance: z.number().positive(),
  exchangeDi: z.number().positive(),
  exchangeFreight: z.number().positive(),
  freightValue: z.number().min(0),
  insuranceValue: z.number().min(0),
  afrmmValue: z.number().min(0),
  localExpenses: z.number().min(0),
  useNcmTable: z.boolean(),
  applyIi: z.boolean(),
  applyIpi: z.boolean(),
  applyPis: z.boolean(),
  applyCofins: z.boolean(),
  applyIcms: z.boolean(),
  defaultRates: z.object({
    ii: z.number().min(0).max(1),
    ipi: z.number().min(0).max(1),
    pis: z.number().min(0).max(1),
    cofins: z.number().min(0).max(1),
    icms: z.number().min(0).max(1),
  }),
  icmsReductionRate: z.number().min(0).max(1),
  items: z.array(simulationItemSchema).min(1),
});

export const ncmRuleSchema = z.object({
  code: z.string().min(8),
  description: z.string().min(1),
  iiRate: z.number().min(0).max(1),
  ipiRate: z.number().min(0).max(1),
  pisRate: z.number().min(0).max(1),
  cofinsRate: z.number().min(0).max(1),
  icmsRate: z.number().min(0).max(1),
  fiscalNote: z.string().optional(),
  validFrom: z.string().optional(),
  validTo: z.string().optional(),
  active: z.boolean().default(true),
});

export const supplierSchema = z.object({
  name: z.string().min(1),
  country: z.string().optional(),
  currency: z.string().optional(),
  avgTerm: z.string().optional(),
  contact: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  notes: z.string().optional(),
  active: z.boolean().default(true),
});
