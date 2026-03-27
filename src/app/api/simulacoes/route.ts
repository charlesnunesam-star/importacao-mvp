import { NextRequest, NextResponse } from 'next/server';
import { SimulationService } from '@/server/services/simulation.service';

export async function GET() {
  const data = await SimulationService.list();
  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const userId = 'mock-user-id';
    const data = await SimulationService.create(body, userId);
    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Erro ao criar simulação.' },
      { status: 400 },
    );
  }
}
