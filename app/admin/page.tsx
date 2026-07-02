import type { Metadata } from 'next';
import AdminPanel from '@/components/sylad/AdminPanel';

export const metadata: Metadata = {
  title: 'Espace administrateur',
  description: 'Gestion des publications et consultation des adhérents du SYLAD-EDU-NC.',
};

export default function AdminPage() {
  return <AdminPanel />;
}
