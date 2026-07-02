import type { Metadata } from 'next';
import PageBanner from '@/components/sylad/PageBanner';
import MembershipForm from '@/components/sylad/MembershipForm';
import { CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Adhérer en ligne',
  description:
    'Rejoignez le SYLAD-EDU-NC en ligne. Remplissez le formulaire d\'adhésion et envoyez vos documents de manière sécurisée.',
};

const perks = [
  'Processus 100% en ligne et sécurisé',
  'Votre dossier traité sous 48h',
  'Aucun frais d\'inscription initial',
  'Accès immédiat au réseau syndical',
];

export default function AdhesionPage() {
  return (
    <>
      <PageBanner
        title="Adhésion en ligne"
        subtitle="Remplissez le formulaire ci-dessous pour rejoindre le SYLAD-EDU-NC. Simple, rapide et sécurisé."
        breadcrumbs={[{ label: 'Adhésion' }]}
        accent="#CC2222"
      />

      {/* Perks bar */}
      <div className="bg-[#1B3A8C]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap justify-center gap-x-8 gap-y-2">
          {perks.map((p, i) => (
            <div key={i} className="flex items-center gap-2 text-white text-xs font-medium">
              <CheckCircle2 size={14} className="text-[#F5A623]" />
              {p}
            </div>
          ))}
        </div>
      </div>

      {/* Membership form */}
      <MembershipForm />
    </>
  );
}
