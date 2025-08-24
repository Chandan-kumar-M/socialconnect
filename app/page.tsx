import { AuthGate } from '@/components/auth-gate';
import Feed from '@/components/feed';

export default function Home() {
  return (
    <AuthGate>
      <Feed />
    </AuthGate>
  );
}
