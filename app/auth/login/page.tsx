'use client';
import { supabase } from '@/lib/supabaseClient';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const next = useSearchParams().get('next') || '/';

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { alert(error.message); setLoading(false); return; }
    // last login update
    await supabase.from('profiles').update({ last_login: new Date().toISOString() }).eq('id', data.user.id);
    router.push(next);
  }

  return (
    <div className="max-w-md mx-auto card p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Welcome back</h1>
      <form className="space-y-3" onSubmit={onSubmit}>
        <Input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <Input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <Button disabled={loading} type="submit">Login</Button>
      </form>
      <div className="text-sm">
        <Link href="/auth/register" className="underline">Create an account</Link> · <Link href="/auth/reset" className="underline">Forgot password?</Link>
      </div>
    </div>
  );
}
