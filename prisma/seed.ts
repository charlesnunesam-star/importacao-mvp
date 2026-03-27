import { PrismaClient, UserRole } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('123456', 10);

  await prisma.user.upsert({
    where: { email: 'admin@empresa.com' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@empresa.com',
      password: passwordHash,
      role: UserRole.ADMIN,
      active: true,
    },
  });

  await prisma.supplier.createMany({
    data: [
      { name: 'Shenzhen Tech Ltd', country: 'China', currency: 'USD', avgTerm: '30 dias', active: true },
      { name: 'HK Net Parts', country: 'Hong Kong', currency: 'USD', avgTerm: '15 dias', active: true },
      { name: 'Dongguan Cooling', country: 'China', currency: 'USD', avgTerm: '20 dias', active: true }
    ],
    skipDuplicates: true,
  });

  await prisma.ncmRule.createMany({
    data: [
      { code: '84715010', description: 'Unidades de processamento', iiRate: 0.16, ipiRate: 0, pisRate: 0.021, cofinsRate: 0.0965, icmsRate: 0.12, active: true },
      { code: '85176259', description: 'Equipamentos de rede', iiRate: 0.16, ipiRate: 0, pisRate: 0.021, cofinsRate: 0.0965, icmsRate: 0.12, active: true },
      { code: '84145990', description: 'Ventiladores e coolers', iiRate: 0.14, ipiRate: 0.05, pisRate: 0.021, cofinsRate: 0.0965, icmsRate: 0.12, active: true }
    ],
    skipDuplicates: true,
  });
}

main().finally(async () => {
  await prisma.$disconnect();
});
