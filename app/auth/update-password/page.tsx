'use client';
import { supabase } from '@/lib/supabaseClient';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UpdatePassword() {
  const [password, setPassword] = useState('');
  const router = useRouter();
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) { alert(error.message); return; }
    router.push('/auth/login');
  }
  return (
    <div className="max-w-md mx-auto card p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Set new password</h1>
      <form className="space-y-3" onSubmit={onSubmit}>
        <Input type="password" placeholder="New password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <Button type="submit">Update</Button>
      </form>
    </div>
  );
}
