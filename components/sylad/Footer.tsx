'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Twitter, Youtube, ArrowUp } from 'lucide-react';

const links = {
  syndicat: [
    { label: 'À propos de nous', href: '/a-propos' },
    { label: 'Nos statuts', href: '/documents/Statuts_SYLAD_EDU_NC_Final_1231.docx', download: true },
    { label: 'Actualités', href: '/actualites' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { label: 'Assistance juridique', href: '/services' },
    { label: 'Formation professionnelle', href: '/services' },
    { label: 'Contribution', href: '/contribution' },
    { label: 'Adhésion en ligne', href: '/adhesion' },
  ],
  contact: [
    { label: 'sylad.edu.nc.rdc@gmail.com', href: 'mailto:sylad.edu.nc.rdc@gmail.com' },
    { label: '+243 81 685 6492', href: 'tel:+243816856492' },
    { label: 'Kinshasa, RD Congo', href: '/contact' },
  ],
};

const socials = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#0D1F4E] text-white">
      {/* DRC flag accent */}
      <div className="h-1 flex">
        <div className="flex-1 bg-[#0060A9]" />
        <div className="w-16 bg-[#F5A623]" />
        <div className="flex-1 bg-[#CC2222]" />
      </div>

      {/* CTA Banner */}
      <div className="bg-[#1B3A8C] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-bold text-lg">Vous n&apos;êtes pas encore membre ?</p>
            <p className="text-blue-200 text-sm">
              Rejoignez le SYLAD-EDU-NC et défendons ensemble vos droits.
            </p>
          </div>
          <Link
            href="/adhesion"
            className="flex-shrink-0 bg-[#CC2222] hover:bg-[#a81b1b] text-white font-semibold px-7 py-3 rounded-md transition-colors shadow-md text-sm"
          >
            Adhérer maintenant
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4 w-fit">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md overflow-hidden">
                <Image
                  src="/logo_sylad.jpg"
                  alt="Logo SYLAD"
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-black text-lg text-white leading-tight">SYLAD</p>
                <p className="text-[#F5A623] font-bold text-xs tracking-widest">EDU-NC</p>
              </div>
            </Link>
            <p className="text-blue-200 text-sm leading-relaxed mb-6">
              Syndicat Libre des Administratifs de l&apos;Éducation Nationale et Nouvelle Citoyenneté.
              <br />
              <em className="text-[#F5A623] text-xs not-italic">
                &ldquo;Défense, Progrès et Travail&rdquo;
              </em>
            </p>
            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#F5A623] flex items-center justify-center transition-colors"
                  >
                    <Icon size={16} className="text-white" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Le syndicat */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Le syndicat
            </h4>
            <ul className="space-y-3">
              {links.syndicat.map((l) => (
                <li key={l.label}>
                  {l.download ? (
                    <a
                      href={l.href}
                      download
                      className="text-blue-200 hover:text-white text-sm transition-colors"
                    >
                      {l.label}
                    </a>
                  ) : (
                    <Link
                      href={l.href}
                      className="text-blue-200 hover:text-white text-sm transition-colors"
                    >
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Nos services
            </h4>
            <ul className="space-y-3">
              {links.services.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-blue-200 hover:text-white text-sm transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-3">
              {links.contact.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith('mailto:') || l.href.startsWith('tel:') ? (
                    <a
                      href={l.href}
                      className="text-blue-200 hover:text-white text-sm transition-colors"
                    >
                      {l.label}
                    </a>
                  ) : (
                    <Link
                      href={l.href}
                      className="text-blue-200 hover:text-white text-sm transition-colors"
                    >
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-blue-300 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} SYLAD-EDU-NC. Tous droits réservés.
          </p>
          <button
            onClick={scrollTop}
            className="flex items-center gap-2 text-blue-300 hover:text-white text-xs transition-colors"
          >
            Retour en haut <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
