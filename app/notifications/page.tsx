'use client';
import { useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useSession } from '@/components/auth-gate';
import { useNotifStore } from '@/lib/store';
import { Button } from '@/components/ui/button';

export default function NotificationsPage() {
  const session = useSession();
  const { notifications, markAllReadLocal, markReadLocal, set } = useNotifStore();

  useEffect(() => {
    if (!session) return;
    const uid = session.user.id;
    supabase.from('notifications').select('*').eq('recipient', uid).order('created_at', { ascending: false }).limit(100)
      .then(({ data }) => set(data || []));
  }, [session, set]);

  async function markAllRead() {
    if (!session) return;
    await supabase.from('notifications').update({ is_read: true }).eq('recipient', session.user.id);
    markAllReadLocal();
  }
  async function markOne(id: string) {
    await supabase.from('notifications').update({ is_read: true }).eq('id', id);
    markReadLocal(id);
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Notifications</h1>
        <Button variant="outline" onClick={markAllRead}>Mark all read</Button>
      </div>
      <div className="grid gap-2">
        {notifications.map(n => (
          <div key={n.id} className="card p-3 flex items-center justify-between">
            <div>
              <div className="text-sm">{n.message}</div>
              <div className="text-xs text-gray-600">{new Date(n.created_at).toLocaleString()}</div>
            </div>
            {!n.is_read && <Button size="sm" variant="outline" onClick={()=>markOne(n.id)}>Mark read</Button>}
          </div>
        ))}
      </div>
    </div>
  );
}
