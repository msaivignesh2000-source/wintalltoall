import { NextRequest, NextResponse } from 'next/server';
import { getStats, writeCommitment, CommitmentType } from '@/lib/storage';

export async function GET() {
  try {
    const stats = getStats();
    return NextResponse.json(stats);
  } catch {
    return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, tree_count, timeline } = body as {
      type: CommitmentType;
      tree_count?: number;
      timeline?: string;
    };

    const validTypes: CommitmentType[] = ['plant_trees', 'care', 'protect', 'tell', 'nothing'];
    if (!validTypes.includes(type)) {
      return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
    }

    const entry = await writeCommitment({ type, tree_count, timeline });
    return NextResponse.json(entry, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to save' }, { status: 500 });
  }
}
