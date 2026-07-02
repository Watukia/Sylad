import type { Metadata } from 'next';
import PageBanner from '@/components/sylad/PageBanner';
import Services from '@/components/sylad/Services';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Nos Services',
  description:
    'Découvrez tous les services du SYLAD-EDU-NC : assistance juridique, formation, aide sociale et représentation syndicale.',
};

const benefits = [
  'Conseil juridique gratuit pour chaque membre',
  'Accompagnement lors de procédures disciplinaires',
  'Accès aux formations professionnelles certifiantes',
  'Aide sociale en cas de difficultés (maladie, décès)',
  'Représentation lors des négociations collectives',
  'Informations régulières sur vos droits et évolutions statutaires',
  'Réseau de solidarité entre membres à l\'échelle nationale',
  'Défense devant toute instance administrative ou juridictionnelle',
];

const faqs = [
  {
    q: 'Comment bénéficier de l\'assistance juridique ?',
    a: 'Tout membre à jour de ses cotisations peut contacter le secrétariat national ou sa section provinciale. Un juriste syndical prendra en charge son dossier dans les 72 heures.',
  },
  {
    q: 'Les formations sont-elles payantes pour les membres ?',
    a: 'Non. Toutes les formations organisées par le SYLAD-EDU-NC sont gratuites pour les membres actifs. Les frais de déplacement peuvent être pris en charge selon la formation.',
  },
  {
    q: 'Comment fonctionne l\'aide sociale ?',
    a: 'Un fonds de solidarité est alimenté par les cotisations. En cas de difficultés avérées (maladie grave, décès d\'un proche, accident), les membres peuvent soumettre une demande à la commission sociale.',
  },
  {
    q: 'Le syndicat peut-il m\'aider si je veux contester une décision de ma hiérarchie ?',
    a: 'Oui. Notre équipe juridique analyse votre situation et vous accompagne dans les démarches de recours administratif ou de conciliation.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Nos Services"
        subtitle="Un accompagnement complet pour chaque membre, à chaque étape de sa vie professionnelle."
        breadcrumbs={[{ label: 'Nos Services' }]}
        accent="#F5A623"
      />

      {/* Services grid (reused component) */}
      <Services />

      {/* Benefits section */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-14 items-center">
          <div className="lg:w-1/2">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              Avantages membres
            </span>
            <h2 className="text-3xl font-black text-[#0D1F4E] mb-4 leading-tight">
              Ce que vous gagnez en adhérant
            </h2>
            <div className="h-1 w-14 bg-[#F5A623] rounded mb-8" />
            <ul className="space-y-3">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/adhesion"
              className="mt-8 inline-flex items-center gap-2 bg-[#CC2222] hover:bg-[#a81b1b] text-white font-semibold px-6 py-3 rounded-md transition-colors shadow-md text-sm"
            >
              Adhérer maintenant <ArrowRight size={16} />
            </Link>
          </div>

          <div className="lg:w-1/2 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.pexels.com/photos/3184655/pexels-photo-3184655.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Services syndicaux SYLAD"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              FAQ
            </span>
            <h2 className="text-3xl font-black text-[#0D1F4E]">Questions fréquentes</h2>
            <div className="h-1 w-14 bg-[#F5A623] rounded mx-auto mt-4" />
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-[#F8FAFC] border border-gray-100 rounded-xl p-6">
                <h3 className="text-[#0D1F4E] font-bold text-sm mb-3 flex items-start gap-2">
                  <span className="text-[#F5A623] font-black">Q.</span>
                  {faq.q}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed pl-5">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-gray-500 text-sm mb-4">Vous avez d&apos;autres questions ?</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-[#1B3A8C] text-[#1B3A8C] font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors text-sm"
            >
              Contactez-nous <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
