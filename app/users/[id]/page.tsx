'use client';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import type { Profile, Post } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function UserProfile() {
  const params = useParams();
  const id = params?.id as string;
  const [profile, setProfile] = useState<Profile|null>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    (async () => {
      const { data: p } = await supabase.from('profiles').select('*').eq('id', id).single();
      setProfile(p as any);
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: f } = await supabase.from('follows').select('*').eq('follower', user.id).eq('following', id).maybeSingle();
        setIsFollowing(!!f);
      }
      const { data: ps } = await supabase.from('posts').select('*').eq('author', id).order('created_at', { ascending: false }).limit(50);
      setPosts(ps as any || []);
    })();
  }, [id]);

  async function toggleFollow() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    if (isFollowing) {
      await supabase.from('follows').delete().eq('follower', user.id).eq('following', id);
      setIsFollowing(false);
    } else {
      await supabase.from('follows').insert({ follower: user.id, following: id });
      setIsFollowing(true);
    }
  }

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      <div className="card p-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">@{profile.username}</h1>
          <p className="text-gray-600">{profile.bio}</p>
          <div className="text-sm text-gray-600 mt-1">
            Followers <Link className="underline" href={`/users/${id}/followers`}>{profile.followers_count}</Link> ·
            Following <Link className="underline" href={`/users/${id}/following`}>{profile.following_count}</Link> ·
            Posts {profile.posts_count}
          </div>
        </div>
        <Button onClick={toggleFollow}>{isFollowing? 'Unfollow' : 'Follow'}</Button>
      </div>
      <div className="space-y-3">
        {posts.map(p => (
          <div key={p.id} className="card p-4">
            <div className="text-sm text-gray-600">{new Date(p.created_at).toLocaleString()} · {p.category}</div>
            <div className="whitespace-pre-wrap">{p.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
