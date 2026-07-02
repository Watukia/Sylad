import type { Metadata } from 'next';
import PageBanner from '@/components/sylad/PageBanner';
import About from '@/components/sylad/About';
import { Award, Flag, Users, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'À propos',
  description:
    'Découvrez l\'histoire, la mission et les valeurs du SYLAD-EDU-NC, syndicat des administratifs de l\'éducation nationale en RDC.',
};

const leadership = [
  {
    name: 'Président National',
    role: 'Direction nationale',
    img: 'https://images.pexels.com/photos/5792641/pexels-photo-5792641.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Secrétaire Général',
    role: 'Administration syndicale',
    img: 'https://images.pexels.com/photos/5792627/pexels-photo-5792627.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Trésorier Général',
    role: 'Gestion financière',
    img: 'https://images.pexels.com/photos/5792648/pexels-photo-5792648.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

const milestones = [
  {
    year: '2021',
    title: 'Fondation du SYLAD-EDU-NC',
    desc: 'Création du syndicat à Kinshasa avec une vingtaine de membres fondateurs issus de l\'éducation nationale.',
  },
  {
    year: '2022',
    title: 'Reconnaissance officielle',
    desc: 'Enregistrement auprès des autorités compétentes et obtention du statut de syndicat légalement reconnu.',
  },
  {
    year: '2023',
    title: 'Expansion nationale',
    desc: 'Ouverture de sections dans 8 provinces supplémentaires avec plus de 200 membres actifs.',
  },
  {
    year: '2024',
    title: 'Premières négociations',
    desc: 'Engagement dans les premières négociations collectives avec le Ministère de l\'Éducation Nationale.',
  },
  {
    year: '2025',
    title: '500 membres actifs',
    desc: 'Franchissement du cap des 500 adhérents et couverture de 12 provinces du pays.',
  },
  {
    year: '2026',
    title: 'Adhésion numérique',
    desc: 'Lancement de la plateforme d\'adhésion en ligne pour simplifier l\'accès au syndicat.',
  },
];

export default function AProposPage() {
  return (
    <>
      <PageBanner
        title="À propos du SYLAD-EDU-NC"
        subtitle="Notre mission, notre histoire et nos valeurs au service des administratifs de l'éducation nationale."
        breadcrumbs={[{ label: 'À propos' }]}
      />

      {/* About section (reused) */}
      <About />

      {/* Mission & Vision */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Flag,
                color: '#1B3A8C',
                bg: 'bg-blue-50',
                title: 'Notre Mission',
                text: 'Défendre les droits professionnels et sociaux de tous les personnels administratifs de l\'éducation nationale en RD Congo, oeuvrer pour l\'amélioration de leurs conditions de vie et de travail, et les représenter auprès des instances gouvernementales.',
              },
              {
                icon: Award,
                color: '#CC2222',
                bg: 'bg-red-50',
                title: 'Notre Vision',
                text: 'Être le syndicat de référence pour les administratifs de l\'éducation en RDC, reconnu pour son efficacité, son intégrité et sa capacité à obtenir des résultats concrets pour ses membres à travers tout le territoire national.',
              },
              {
                icon: Users,
                color: '#F5A623',
                bg: 'bg-amber-50',
                title: 'Nos Membres',
                text: 'Nous représentons les secrétaires, comptables, gestionnaires, agents de surface, archivistes et tous les personnels administratifs non-enseignants qui contribuent au bon fonctionnement des établissements scolaires et des directions éducatives.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                  <div className={`inline-flex p-3 rounded-xl ${item.bg} mb-5`}>
                    <Icon size={24} style={{ color: item.color }} />
                  </div>
                  <h3 className="text-[#0D1F4E] font-bold text-xl mb-3">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              Notre parcours
            </span>
            <h2 className="text-3xl font-black text-[#0D1F4E]">Histoire du syndicat</h2>
            <div className="h-1 w-14 bg-[#F5A623] rounded mx-auto mt-4" />
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-px" />

            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div
                  key={i}
                  className={`relative flex flex-col md:flex-row gap-6 md:gap-10 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-[#1B3A8C] border-4 border-white shadow-md -translate-x-1/2 mt-1" />

                  {/* Year */}
                  <div
                    className={`md:w-5/12 pl-14 md:pl-0 ${
                      i % 2 === 0 ? 'md:text-right' : 'md:text-left md:pl-14'
                    }`}
                  >
                    <span className="inline-block bg-[#1B3A8C] text-white text-xs font-bold px-3 py-1 rounded-full">
                      {m.year}
                    </span>
                  </div>

                  {/* Content */}
                  <div
                    className={`md:w-5/12 pl-14 md:pl-0 ${
                      i % 2 === 0 ? 'md:text-left md:pl-10' : 'md:text-left'
                    }`}
                  >
                    <h4 className="text-[#0D1F4E] font-bold mb-1">{m.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              Direction
            </span>
            <h2 className="text-3xl font-black text-[#0D1F4E]">Notre bureau national</h2>
            <div className="h-1 w-14 bg-[#F5A623] rounded mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {leadership.map((l, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 text-center">
                <div className="h-40 overflow-hidden">
                  <img src={l.img} alt={l.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-[#0D1F4E] font-bold text-sm">{l.name}</p>
                  <p className="text-gray-400 text-xs mt-1">{l.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Presence */}
      <section className="py-16 bg-[#0D1F4E]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F5A623] mb-3">
                Présence nationale
              </span>
              <h2 className="text-3xl font-black text-white mb-4">Nous sommes dans 12 provinces</h2>
              <p className="text-blue-200 text-sm leading-relaxed">
                Le SYLAD-EDU-NC est implanté dans les principales provinces de la RD Congo,
                garantissant une représentation locale et un accès aux services syndicaux pour
                chaque membre, où qu&apos;il se trouve.
              </p>
            </div>
            <div className="md:w-1/2 grid grid-cols-3 gap-3">
              {[
                'Kinshasa', 'Kongo-Central', 'Kwilu', 'Kasaï', 'Kasaï-Oriental',
                'Nord-Kivu', 'Sud-Kivu', 'Maniema', 'Haut-Katanga', 'Lualaba',
                'Équateur', 'Sud-Ubangi',
              ].map((prov) => (
                <div key={prov} className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2">
                  <MapPin size={12} className="text-[#F5A623] flex-shrink-0" />
                  <span className="text-white text-xs">{prov}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
