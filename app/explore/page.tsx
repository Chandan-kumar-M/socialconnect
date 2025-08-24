'use client';
import { supabase } from '@/lib/supabaseClient';
import { useEffect, useState } from 'react';
import type { Profile } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Explore() {
  const [users, setUsers] = useState<Profile[]>([]);
  const [following, setFollowing] = useState<string[]>([]);
  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      const { data: profiles } = await supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(50);
      setUsers((profiles||[]) as any);
      if (user) {
        const { data: f } = await supabase.from('follows').select('following').eq('follower', user.id);
        setFollowing((f||[]).map(x=>x.following));
      }
    })();
  }, []);

  async function toggleFollow(target: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const isFollowing = following.includes(target);
    if (isFollowing) {
      await supabase.from('follows').delete().eq('follower', user.id).eq('following', target);
      setFollowing(following.filter(x=>x!==target));
    } else {
      await supabase.from('follows').insert({ follower: user.id, following: target });
      setFollowing([target, ...following]);
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Explore users</h1>
      <div className="grid gap-3">
        {users.map(u => (
          <div key={u.id} className="card p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold">@{u.username}</div>
              <div className="text-sm text-gray-600">{u.bio}</div>
            </div>
            <div className="flex items-center gap-3">
              <Link href={`/users/${u.id}`} className="underline text-sm">View</Link>
              <Button variant={following.includes(u.id) ? 'outline' : 'default'} onClick={()=>toggleFollow(u.id)}>
                {following.includes(u.id) ? 'Unfollow' : 'Follow'}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
