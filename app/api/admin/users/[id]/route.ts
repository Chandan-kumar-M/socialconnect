import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseServer';

export async function GET(_: NextRequest, { params }: { params: { id: string }}) {
  const supa = supabaseAdmin();
  const { data, error } = await supa.from('profiles').select('*').eq('id', params.id).single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ user: data });
}
