'use client';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function Following() {
  const { id } = useParams() as any;
  const [list, setList] = useState<any[]>([]);
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('follows').select('following, profiles!following(*)').eq('follower', id);
      setList(data||[]);
    })();
  }, [id]);
  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold">Following</h1>
      {list.map((r,i) => <div key={i} className="card p-3">@{r.profiles.username}</div>)}
    </div>
  );
}
