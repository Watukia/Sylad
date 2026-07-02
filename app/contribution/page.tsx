import type { Metadata } from 'next';
import PageBanner from '@/components/sylad/PageBanner';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, CreditCard, Wallet, Users, Clock, HelpCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contribution',
  description:
    'Informations sur les cotisations syndicales au SYLAD-EDU-NC. Montants, modes de paiement et avantages pour les membres.',
};

const contributionRates = [
  {
    category: 'Membres actifs',
    amount: '5 000 FC',
    period: '/ mois',
    desc: 'Personnels administratifs en activité de service',
    color: '#1B3A8C',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  {
    category: 'Membres retraités',
    amount: '2 500 FC',
    period: '/ mois',
    desc: 'Anciens personnels administratifs à la retraite',
    color: '#F5A623',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  {
    category: 'Membres en disponibilité',
    amount: '2 500 FC',
    period: '/ mois',
    desc: 'Personnels en disponibilité ou en situation particulière',
    color: '#CC2222',
    bg: 'bg-red-50',
    border: 'border-red-200',
  },
];

const paymentMethods = [
  {
    icon: Wallet,
    title: 'Mobile Money',
    desc: 'Paiement via Orange Money, M-Pesa, Airtel Money. Envoyez votre cotisation au numéro du trésorier avec votre nom en message.',
    color: '#F5A623',
  },
  {
    icon: CreditCard,
    title: 'Virement bancaire',
    desc: 'Virement direct sur le compte bancaire du syndicat. Coordonnées disponibles auprès du trésorier national.',
    color: '#1B3A8C',
  },
  {
    icon: Users,
    title: 'Paiement groupé',
    desc: 'Pour les sections provinciales, le responsable local peut collecter et transmettre les cotisations de tous les membres.',
    color: '#CC2222',
  },
];

const faqs = [
  {
    q: 'Quand dois-je payer ma cotisation ?',
    a: 'La cotisation est due chaque début de mois. Un membre est considéré à jour s\'il a payé sa cotisation du mois en cours.',
  },
  {
    q: 'Puis-je payer plusieurs mois à l\'avance ?',
    a: 'Oui. Vous pouvez payer pour 3, 6 ou 12 mois d\'avance. Un reçu vous sera remis précisant la période couverte.',
  },
  {
    q: 'Que se passe-t-il si je ne paie pas ma cotisation ?',
    a: 'Après 3 mois sans cotisation, le membre est suspendu des services syndicaux. Après 6 mois, l\'adhésion peut être résiliée selon les statuts.',
  },
  {
    q: 'À quoi servent les cotisations ?',
    a: 'Les cotisations financent l\'assistance juridique, les formations, le fonds de solidarité sociale, les communications et le fonctionnement du syndicat.',
  },
  {
    q: 'Comment obtenir un reçu de paiement ?',
    a: 'Après chaque paiement, le trésorier émet un reçu numéroté. Vous pouvez aussi le demander par email à sylad.edu.nc.rdc@gmail.com.',
  },
];

export default function ContributionPage() {
  return (
    <>
      <PageBanner
        title="Contribution syndicale"
        subtitle="Informations sur les cotisations, modes de paiement et avantages réservés aux membres à jour."
        breadcrumbs={[{ label: 'Contribution' }]}
        accent="#F5A623"
      />

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gray-600 leading-relaxed mb-8">
              La contribution financière des membres est essentielle au fonctionnement du syndicat.
              Elle permet d&apos;assurer la défense de vos droits, l&apos;assistance juridique,
              la formation continue et la solidarité entre membres. En tant que membre du
              <strong className="text-[#1B3A8C]"> SYLAD-EDU-NC</strong>, vous êtes invité à
              respecter vos engagements de cotisation.
            </p>
            <div className="inline-flex items-center gap-2 bg-[#EBF2FF] border border-[#1B3A8C]/20 rounded-full px-5 py-2 text-sm">
              <Clock size={16} className="text-[#1B3A8C]" />
              <span className="text-[#1B3A8C] font-medium">Cotisation mensuelle — payable au début de chaque mois</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tarifs */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              Tarifs
            </span>
            <h2 className="text-3xl font-black text-[#0D1F4E]">Montants des cotisations</h2>
            <div className="h-1 w-14 bg-[#F5A623] rounded mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {contributionRates.map((r, i) => (
              <div
                key={i}
                className={`${r.bg} border ${r.border} rounded-2xl p-8 text-center`}
              >
                <h3 className="text-[#0D1F4E] font-bold text-lg mb-3">{r.category}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-black" style={{ color: r.color }}>
                    {r.amount}
                  </span>
                  <span className="text-gray-500 text-lg">{r.period}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-500 text-xs mt-8">
            Les montants peuvent évoluer suite aux décisions du Congrès national.
          </p>
        </div>
      </section>

      {/* Modes de paiement */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              Paiement
            </span>
            <h2 className="text-3xl font-black text-[#0D1F4E]">Comment cotiser</h2>
            <div className="h-1 w-14 bg-[#F5A623] rounded mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {paymentMethods.map((m, i) => {
              const Icon = m.icon;
              return (
                <div
                  key={i}
                  className="bg-[#F8FAFC] border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow"
                >
                  <div
                    className="inline-flex w-12 h-12 rounded-xl items-center justify-center mb-4"
                    style={{ backgroundColor: `${m.color}20` }}
                  >
                    <Icon size={22} style={{ color: m.color }} />
                  </div>
                  <h3 className="text-[#0D1F4E] font-bold text-lg mb-2">{m.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Contact info */}
          <div className="mt-12 bg-[#0D1F4E] rounded-2xl p-8 max-w-2xl mx-auto text-center">
            <p className="text-white font-bold mb-2">Pour obtenir les coordonnées de paiement</p>
            <p className="text-blue-200 text-sm mb-4">
              Contactez le trésorier national ou votre section provinciale.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+243816856492"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                +243 81 685 6492
              </a>
              <a
                href="mailto:sylad.edu.nc.rdc@gmail.com"
                className="inline-flex items-center gap-2 bg-[#F5A623] hover:bg-[#C67F0A] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                sylad.edu.nc.rdc@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              Avantages
            </span>
            <h2 className="text-3xl font-black text-[#0D1F4E] mb-4">
              Pourquoi cotiser régulièrement ?
            </h2>
            <div className="h-1 w-14 bg-[#F5A623] rounded mb-6" />
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Être à jour de cotisation vous garantit l&apos;accès complet aux services du syndicat
              et renforce notre capacité à défendre collectivement les droits de tous les administratifs.
            </p>
            <ul className="space-y-3">
              {[
                'Accès illimité à l\'assistance juridique',
                'Participation aux formations professionnelles',
                'Éligibilité à l\'aide sociale en cas de difficultés',
                'Droit de vote et d\'éligibilité aux instances syndicales',
                'Réceptions des informations et communiqués exclusifs',
                'Soutien en cas de litige avec l\'administration',
              ].map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2 rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Membres SYLAD-EDU-NC"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              FAQ
            </span>
            <h2 className="text-3xl font-black text-[#0D1F4E]">Questions fréquentes</h2>
            <div className="h-1 w-14 bg-[#F5A623] rounded mx-auto mt-4" />
          </div>

          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div
                key={i}
                className="bg-[#F8FAFC] border border-gray-100 rounded-xl p-6"
              >
                <h3 className="flex items-start gap-2 text-[#0D1F4E] font-bold text-sm mb-3">
                  <HelpCircle size={16} className="text-[#F5A623] flex-shrink-0 mt-0.5" />
                  {f.q}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed pl-6">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-[#0D1F4E] via-[#1B3A8C] to-[#0D1F4E]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#F5A623] text-xs font-bold uppercase tracking-widest mb-3">
            Pas encore membre ?
          </p>
          <h2 className="text-3xl font-black text-white mb-4">
            Rejoignez le SYLAD-EDU-NC aujourd&apos;hui
          </h2>
          <p className="text-blue-200 text-sm max-w-md mx-auto mb-6">
            L&apos;adhésion est simple et rapide. Remplissez le formulaire en ligne et rejoignez
            des centaines d&apos;administratifs engagés pour la défense de leurs droits.
          </p>
          <Link
            href="/adhesion"
            className="inline-flex items-center gap-2 bg-[#CC2222] hover:bg-[#a81b1b] text-white font-semibold px-8 py-4 rounded-lg transition-colors shadow-xl text-sm"
          >
            Adhérer maintenant <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
