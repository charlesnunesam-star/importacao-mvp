import { NextResponse } from 'next/server';
import { SimulationService } from '@/server/services/simulation.service';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const data = await SimulationService.getById(params.id);
    return NextResponse.json({ data });
  } catch {
    return NextResponse.json({ message: 'Simulação não encontrada.' }, { status: 404 });
  }
}
