import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseServer';

export async function DELETE(_: Request, { params }: { params: { id: string }}) {
  const supa = supabaseAdmin();
  const { error } = await supa.from('posts').delete().eq('id', params.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
