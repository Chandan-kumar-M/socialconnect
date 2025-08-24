'use client';
import { supabase } from '@/lib/supabaseClient';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { isValidUsername } from '@/lib/validators';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidUsername(username)) { alert('Username must be 3-30, alphanumeric or underscore'); return; }
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { data: { username, first_name: first, last_name: last }, emailRedirectTo: window.location.origin + '/auth/login' }
    });
    if (error) { alert(error.message); setLoading(false); return; }
    alert('Check your email to verify your account.');
    router.push('/auth/login');
  }

  return (
    <div className="max-w-md mx-auto card p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Create account</h1>
      <form className="space-y-3" onSubmit={onSubmit}>
        <Input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <Input type="text" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} required />
        <div className="grid grid-cols-2 gap-3">
          <Input type="text" placeholder="First name" value={first} onChange={e=>setFirst(e.target.value)} />
          <Input type="text" placeholder="Last name" value={last} onChange={e=>setLast(e.target.value)} />
        </div>
        <Input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <Button disabled={loading} type="submit">Register</Button>
      </form>
      <div className="text-sm">
        <Link href="/auth/login" className="underline">Already have an account?</Link>
      </div>
    </div>
  );
}
