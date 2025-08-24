import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseServer';

export async function GET() {
  const supa = supabaseAdmin();
  const [{ data: users }, { data: posts }] = await Promise.all([
    supa.from('profiles').select('id', { count: 'exact', head: true }),
    supa.from('posts').select('id', { count: 'exact', head: true }),
  ]);
  const today = new Date(); today.setHours(0,0,0,0);
  const { data: activeToday } = await supa.from('posts').select('id', { count: 'exact', head: true }).gte('created_at', today.toISOString());
  return NextResponse.json({ total_users: users?.length ?? 0, total_posts: posts?.length ?? 0, active_today: activeToday?.length ?? 0 });
}
