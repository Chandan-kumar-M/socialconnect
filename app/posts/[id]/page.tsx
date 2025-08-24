'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import type { Post, Comment } from '@/lib/types';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function PostPage() {
  const { id } = useParams() as any;
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    async function checkAuthAndLoad() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        router.replace(`/auth/login?next=/post/${id}`);
        return;
      }

      const { data: p } = await supabase
        .from('posts')
        .select('*')
        .eq('id', id)
        .single();
      setPost(p as any);

      const { data: c } = await supabase
        .from('comments')
        .select('*')
        .eq('post', id)
        .order('created_at', { ascending: false });
      setComments((c as any) || []);

      setLoading(false);
      setAuthChecked(true);
    }

    checkAuthAndLoad();
  }, [id, router]);

  async function addComment() {
    if (!content.trim()) return;
    const { data: { session } } = await supabase.auth.getSession();
    const user = session?.user;
    if (!user) {
      router.replace(`/auth/login?next=/post/${id}`);
      return;
    }
    await supabase.from('comments').insert({
      content,
      author: user.id,
      post: id,
    });
    setContent('');
    const { data: c } = await supabase
      .from('comments')
      .select('*')
      .eq('post', id)
      .order('created_at', { ascending: false });
    setComments((c as any) || []);
  }

  if (!authChecked || loading) return <p>Loading...</p>;

  return (
    <div className="space-y-4">
      {post ? (
        <div className="card p-4">
          <div className="text-sm text-gray-600">
            {new Date(post.created_at).toLocaleString()} · {post.category}
          </div>
          <div className="whitespace-pre-wrap">{post.content}</div>
        </div>
      ) : (
        'Post not found'
      )}

      <div className="card p-4 space-y-3">
        <h2 className="font-semibold">Comments</h2>
        <div className="space-y-2">
          {comments.map((c) => (
            <div key={c.id} className="border-b pb-2">
              <div className="text-sm text-gray-600">
                {new Date(c.created_at).toLocaleString()}
              </div>
              <div>{c.content}</div>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={200}
            placeholder="Write a comment..."
          />
          <Button onClick={addComment}>Send</Button>
        </div>
      </div>
    </div>
  );
}
