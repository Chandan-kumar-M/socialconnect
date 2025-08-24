import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseServer';

export async function POST(_: Request, { params }: { params: { id: string }}) {
  const supa = supabaseAdmin();
  const { error } = await supa.from('posts').update({ is_active: false }).eq('author', params.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
