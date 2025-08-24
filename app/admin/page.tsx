'use client';
import { useEffect, useState } from 'react';

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const s = await fetch('/api/admin/stats').then(r=>r.json());
      setStats(s);
      const u = await fetch('/api/admin/users').then(r=>r.json());
      setUsers(u.users || []);
    })();
  }, []);

  async function deactivate(id: string) {
    await fetch(`/api/admin/users/${id}/deactivate`, { method: 'POST' });
    alert('User deactivated (posts hidden).');
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Admin</h1>
      <div className="grid grid-cols-3 gap-3">
        <div className="card p-4"><div className="text-sm text-gray-600">Total users</div><div className="text-2xl font-bold">{stats?.total_users ?? '—'}</div></div>
        <div className="card p-4"><div className="text-sm text-gray-600">Total posts</div><div className="text-2xl font-bold">{stats?.total_posts ?? '—'}</div></div>
        <div className="card p-4"><div className="text-sm text-gray-600">Active today</div><div className="text-2xl font-bold">{stats?.active_today ?? '—'}</div></div>
      </div>
      <div className="card p-4">
        <h2 className="font-semibold mb-3">Users</h2>
        <div className="grid gap-2">
          {users.map(u => (
            <div key={u.id} className="flex items-center justify-between border-b py-2">
              <div>
                <div className="font-semibold">@{u.username}</div>
                <div className="text-sm text-gray-600">{u.first_name} {u.last_name}</div>
              </div>
              <button className="text-red-600 underline" onClick={()=>deactivate(u.id)}>Deactivate</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
