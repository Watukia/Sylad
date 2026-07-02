import Link from 'next/link';
import {
  Users,
  Newspaper,
  ShieldCheck,
  HeartHandshake,
  Wallet,
  ArrowRight,
  Scale,
  GraduationCap,
  Megaphone,
  BookOpen,
} from 'lucide-react';

const sections = [
  {
    icon: Users,
    label: 'À propos',
    href: '/a-propos',
    desc: 'Notre mission, nos valeurs et l\'histoire du SYLAD-EDU-NC.',
    color: '#1B3A8C',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    icon: Newspaper,
    label: 'Actualités',
    href: '/actualites',
    desc: 'Suivez toutes les actions et communiqués du syndicat.',
    color: '#CC2222',
    bg: 'bg-red-50',
    border: 'border-red-100',
  },
  {
    icon: ShieldCheck,
    label: 'Nos Services',
    href: '/services',
    desc: 'Assistance juridique, formation, aide sociale et plus.',
    color: '#F5A623',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
  },
  {
    icon: Wallet,
    label: 'Contribution',
    href: '/contribution',
    desc: 'Informations sur les cotisations syndicales mensuelles.',
    color: '#1B3A8C',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    icon: HeartHandshake,
    label: 'Adhérer',
    href: '/adhesion',
    desc: 'Rejoignez le syndicat en quelques minutes, en ligne.',
    color: '#1B3A8C',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    cta: true,
  },
];

const highlights = [
  {
    icon: Scale,
    title: 'Défense juridique',
    desc: 'Accompagnement de chaque membre face aux litiges professionnels.',
  },
  {
    icon: GraduationCap,
    title: 'Formation continue',
    desc: 'Programmes de renforcement des compétences et séminaires.',
  },
  {
    icon: Megaphone,
    title: 'Représentation nationale',
    desc: 'Voix officielle auprès du Ministère et des partenaires sociaux.',
  },
  {
    icon: BookOpen,
    title: 'Information syndicale',
    desc: 'Newsletters, guides et ressources pour connaître vos droits.',
  },
];

export default function HomeOverview() {
  return (
    <>
      {/* Quick nav tiles */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              Le syndicat
            </span>
            <h2 className="text-3xl font-black text-[#0D1F4E]">
              Tout ce que nous faisons pour vous
            </h2>
            <div className="h-1 w-14 bg-[#F5A623] rounded mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sections.map((s) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.href}
                  href={s.href}
                  className={`group flex flex-col p-6 rounded-2xl border ${s.border} ${s.bg} hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
                >
                  <div
                    className="inline-flex w-12 h-12 rounded-xl items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: s.color }}
                  >
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-[#0D1F4E] font-bold text-lg mb-1">{s.label}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">{s.desc}</p>
                  <span
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all"
                    style={{ color: s.color }}
                  >
                    Découvrir <ArrowRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo + highlights */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-14 items-center">
          {/* Photo collage */}
          <div className="lg:w-5/12 relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Membres SYLAD-EDU-NC"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 bg-[#1B3A8C] text-white rounded-2xl px-5 py-4 shadow-xl">
              <p className="text-3xl font-black text-[#F5A623]">500+</p>
              <p className="text-xs text-blue-200 font-medium">membres dans tout le pays</p>
            </div>
          </div>

          {/* Text + highlights */}
          <div className="lg:w-7/12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              Notre engagement
            </span>
            <h2 className="text-3xl font-black text-[#0D1F4E] mb-4 leading-tight">
              Un syndicat qui agit chaque jour pour vous
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8 text-sm">
              Depuis sa fondation, le SYLAD-EDU-NC travaille sans relâche pour améliorer les
              conditions de travail de tous les personnels administratifs de l&apos;éducation nationale
              en RD Congo. Nos actions concrètes font la différence.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#1B3A8C]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={16} className="text-[#1B3A8C]" />
                    </div>
                    <div>
                      <p className="text-[#0D1F4E] font-semibold text-sm">{h.title}</p>
                      <p className="text-gray-500 text-xs leading-relaxed">{h.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <Link
              href="/a-propos"
              className="mt-8 inline-flex items-center gap-2 bg-[#1B3A8C] hover:bg-[#0D1F4E] text-white font-semibold px-6 py-3 rounded-md transition-colors shadow-md text-sm"
            >
              En savoir plus sur nous <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest news preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-2">
                Actualités
              </span>
              <h2 className="text-3xl font-black text-[#0D1F4E]">Dernières nouvelles</h2>
              <div className="h-1 w-14 bg-[#F5A623] rounded mt-3" />
            </div>
            <Link
              href="/actualites"
              className="flex items-center gap-1.5 text-[#1B3A8C] font-semibold text-sm hover:gap-3 transition-all flex-shrink-0"
            >
              Toutes les actualités <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                cat: 'Communiqué',
                catColor: 'bg-blue-100 text-[#1B3A8C]',
                date: '28 juin 2026',
                title: 'Visite du Président National au Sud-Ubangi 1',
                img: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=600',
              },
              {
                cat: 'Action syndicale',
                catColor: 'bg-red-100 text-[#CC2222]',
                date: '15 juin 2026',
                title: 'Négociations sur les conditions salariales du personnel administratif',
                img: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600',
              },
              {
                cat: 'Formation',
                catColor: 'bg-amber-100 text-[#C67F0A]',
                date: '5 juin 2026',
                title: 'Séminaire de formation sur les droits syndicaux à Kinshasa',
                img: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
              },
            ].map((a, i) => (
              <Link
                key={i}
                href="/actualites"
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 block"
              >
                <div className="relative overflow-hidden h-44">
                  <img
                    src={a.img}
                    alt={a.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${a.catColor}`}>
                      {a.cat}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-gray-400 text-xs mb-2">{a.date}</p>
                  <h3 className="text-[#0D1F4E] font-bold text-sm leading-snug group-hover:text-[#1B3A8C] transition-colors">
                    {a.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA adhesion */}
      <section className="py-20 bg-gradient-to-br from-[#0D1F4E] via-[#1B3A8C] to-[#0D1F4E]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#F5A623] text-xs font-bold uppercase tracking-widest mb-3">
            Rejoignez-nous
          </p>
          <h2 className="text-4xl font-black text-white mb-4">
            Adhérez dès aujourd&apos;hui
          </h2>
          <p className="text-blue-200 text-sm max-w-md mx-auto mb-8 leading-relaxed">
            Devenez membre du SYLAD-EDU-NC et bénéficiez d&apos;une protection syndicale complète.
            L&apos;adhésion en ligne est simple, rapide et sécurisée.
          </p>
          <Link
            href="/adhesion"
            className="inline-flex items-center gap-2 bg-[#CC2222] hover:bg-[#a81b1b] text-white font-semibold px-8 py-4 rounded-md transition-colors shadow-xl text-sm"
          >
            Commencer mon adhésion <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
