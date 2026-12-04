import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/requireAdmin';

export async function GET() {
  try {
    const denied = await requireAdmin();
    if (denied) return denied;
    const media = await prisma.media.findMany({
      orderBy: { uploaded: 'desc' },
    });
    return NextResponse.json(media);
  } catch (error: unknown) {
    console.error('Error fetching media:', error);
    return NextResponse.json([], { status: 500 });
  }
}
