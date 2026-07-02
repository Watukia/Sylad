'use client';

import Link from 'next/link';
import { ShieldCheck, ArrowRight } from 'lucide-react';

const stats = [
  { value: '500+', label: 'Membres actifs' },
  { value: '12', label: 'Provinces couvertes' },
  { value: '5+', label: 'Années de défense' },
  { value: '100%', label: 'Pour les administratifs' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D1F4E]/95 via-[#1B3A8C]/85 to-[#1B3A8C]/60" />

      {/* DRC flag accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 flex">
        <div className="flex-1 bg-[#0060A9]" />
        <div className="w-16 bg-[#F5A623]" />
        <div className="flex-1 bg-[#CC2222]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-36">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
            <ShieldCheck size={14} className="text-[#F5A623]" />
            <span className="text-white/90 text-xs font-medium tracking-wide uppercase">
              Syndicat Officiel — RD Congo
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6">
            <span className="text-[#F5A623]">SYLAD-EDU-NC</span>
            <br />
            <span className="font-light text-3xl md:text-4xl">Ensemble, défendons vos droits</span>
          </h1>

          <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl">
            Le Syndicat Libre des Administratifs de l&apos;Éducation Nationale et Nouvelle Citoyenneté
            — au service de tous les personnels administratifs de l&apos;éducation en RD Congo.
          </p>

          {/* Motto */}
          <div className="flex items-center gap-2 mb-10">
            <div className="h-px w-8 bg-[#F5A623]" />
            <span className="text-[#F5A623] italic font-medium text-sm">
              &ldquo;Défense, Progrès et Travail&rdquo;
            </span>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/adhesion"
              className="flex items-center gap-2 bg-[#CC2222] hover:bg-[#a81b1b] text-white font-semibold px-7 py-3.5 rounded-md transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-200"
            >
              Adhérer maintenant
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/a-propos"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-md transition-all backdrop-blur-sm"
            >
              En savoir plus
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {stats.map((s, i) => (
            <div key={i} className="bg-[#0D1F4E]/60 backdrop-blur-sm px-6 py-5 text-center">
              <p className="text-3xl font-black text-[#F5A623] mb-1">{s.value}</p>
              <p className="text-xs text-white/70 font-medium uppercase tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
