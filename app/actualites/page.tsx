import type { Metadata } from 'next';
import PageBanner from '@/components/sylad/PageBanner';
import PublicationsFeed from '@/components/sylad/PublicationsFeed';

export const metadata: Metadata = {
  title: 'Actualités',
  description:
    'Toutes les actualités, communiqués et informations du SYLAD-EDU-NC, syndicat des administratifs de l\'éducation.',
};

export default function ActualitesPage() {
  return (
    <>
      <PageBanner
        title="Actualités"
        subtitle="Toutes les informations, communiqués et résultats de votre syndicat."
        breadcrumbs={[{ label: 'Actualités' }]}
        accent="#CC2222"
      />

      <PublicationsFeed />
    </>
  );
}
