import type { Metadata } from 'next';
import { ProfileForm } from '@/components/account/ProfileForm';
import { getMe } from '@/lib/shop';

export const metadata: Metadata = { title: 'My details' };

export default async function ProfilePage() {
  return <ProfileForm me={await getMe()} />;
}
