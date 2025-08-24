'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import type { Profile } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

function ProfileEditor({ profile }: { profile: Profile }) {
  const [form, setForm] = useState(profile);
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();

  async function save() {
    let avatar_url = form.avatar_url;

    if (file) {
      const ext = file.name.split('.').pop();
      const path = `${profile.id}/${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from('avatars') // bucket name must match exactly
        .upload(path, file, { upsert: true });

      if (upErr) {
        alert(upErr.message);
        return;
      }
      const { data } = supabase.storage.from('avatars').getPublicUrl(path);
      avatar_url = data.publicUrl;
    }

    const { error } = await supabase
      .from('profiles')
      .update({
        username: form.username,
        first_name: form.first_name,
        last_name: form.last_name,
        bio: form.bio,
        website: form.website,
        location: form.location,
        privacy: form.privacy,
        avatar_url,
      })
      .eq('id', profile.id);

    if (error) {
      alert(error.message);
      return;
    }

    // Go straight to home (feed)
    router.replace('/');
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100">
          {form.avatar_url && (
            <Image src={form.avatar_url} alt="avatar" width={64} height={64} />
          )}
        </div>
        <input
          type="file"
          accept="image/png,image/jpeg"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
      </div>

      <Input
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
        placeholder="Username"
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          value={form.first_name || ''}
          onChange={(e) => setForm({ ...form, first_name: e.target.value })}
          placeholder="First name"
        />
        <Input
          value={form.last_name || ''}
          onChange={(e) => setForm({ ...form, last_name: e.target.value })}
          placeholder="Last name"
        />
      </div>

      <Textarea
        value={form.bio || ''}
        onChange={(e) => setForm({ ...form, bio: e.target.value })}
        placeholder="Bio (max 160)"
        maxLength={160}
      />

      <Input
        value={form.website || ''}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
        placeholder="Website"
      />

      <Input
        value={form.location || ''}
        onChange={(e) => setForm({ ...form, location: e.target.value })}
        placeholder="Location"
      />

      <div>
        <label>Privacy: </label>
        <select
          className="border rounded-xl h-10 px-3"
          value={form.privacy}
          onChange={(e) =>
            setForm({ ...form, privacy: e.target.value as any })
          }
        >
          <option value="public">Public</option>
          <option value="followers_only">Followers only</option>
          <option value="private">Private</option>
        </select>
      </div>

      <Button onClick={save}>Save</Button>
      <div className="text-sm text-gray-600">
        Followers: {form.followers_count} · Following: {form.following_count} ·
        Posts: {form.posts_count}
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      // Use getSession for stability
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        router.replace('/auth/login?next=/profile');
        return;
      }
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (error) {
        // Don’t kick the user unless you really need to;
        // but you can show an error UI instead.
        console.error(error);
      }
      setProfile((data as any) || null);
      setLoading(false);
    })();
  }, [router]);

  if (loading) {
    return (
      <div className="max-w-xl mx-auto card p-6">
        <p>Loading...</p>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="max-w-xl mx-auto card p-6">
      <h1 className="text-2xl font-semibold mb-4">Your Profile</h1>
      <ProfileEditor profile={profile} />
    </div>
  );
}
