import { NextRequest, NextResponse } from 'next/server';
import { NcmService } from '@/server/services/ncm.service';

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const search = url.searchParams.get('search') || undefined;
  const data = await NcmService.list(search);
  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = await NcmService.create(body);
    return NextResponse.json({ data }, { status: 201 });
  } catch {
    return NextResponse.json({ message: 'Erro ao criar NCM.' }, { status: 400 });
  }
}
