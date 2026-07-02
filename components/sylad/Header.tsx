'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Mail } from 'lucide-react';

const navLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Actualités', href: '/actualites' },
  { label: 'Nos Services', href: '/services' },
  { label: 'Contribution', href: '/contribution' },
  { label: 'Contact', href: '/contact' },
  { label: 'Admin', href: '/admin' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#0D1F4E] text-white text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <p className="text-blue-200">
            Syndicat Libre des Administratifs de l&apos;Éducation Nationale et Nouvelle Citoyenneté
          </p>
          <div className="flex items-center gap-6">
            <a
              href="tel:+243816856492"
              className="flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors"
            >
              <Phone size={12} />
              <span>+243 81 685 6492</span>
            </a>
            <a
              href="mailto:sylad.edu.nc.rdc@gmail.com"
              className="flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors"
            >
              <Mail size={12} />
              <span>sylad.edu.nc.rdc@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-lg' : 'bg-white border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-md group-hover:shadow-lg transition-shadow">
                <Image
                  src="/logo_sylad.jpg"
                  alt="Logo SYLAD"
                  width={56}
                  height={56}
                  className="h-full w-full object-contain"
                  priority
                />
              </div>
              <div className="hidden sm:block">
                <p className="text-[#1B3A8C] font-black text-xl leading-tight tracking-tight">SYLAD</p>
                <p className="text-[#F5A623] font-bold text-xs tracking-widest uppercase leading-tight">
                  EDU-NC
                </p>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const active =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-150 ${
                      active
                        ? 'text-[#1B3A8C] bg-blue-50 font-semibold'
                        : 'text-gray-700 hover:text-[#1B3A8C] hover:bg-blue-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="/documents/Statuts_SYLAD_EDU_NC_Final_1231.docx"
                download
                className="text-sm font-medium text-[#1B3A8C] border border-[#1B3A8C] px-4 py-2 rounded-md hover:bg-blue-50 transition-colors"
              >
                Nos Statuts
              </a>
              <Link
                href="/adhesion"
                className="text-sm font-semibold bg-[#CC2222] text-white px-5 py-2 rounded-md hover:bg-[#a81b1b] transition-colors shadow-sm"
              >
                Adhérer
              </Link>
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => {
                const active =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-left px-4 py-3 text-sm font-medium rounded-md transition-all ${
                      active
                        ? 'text-[#1B3A8C] bg-blue-50 font-semibold'
                        : 'text-gray-700 hover:text-[#1B3A8C] hover:bg-blue-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-2 flex flex-col gap-2 border-t border-gray-100 mt-2">
                <a
                  href="/documents/Statuts_SYLAD_EDU_NC_Final_1231.docx"
                  download
                  className="text-sm font-medium text-center text-[#1B3A8C] border border-[#1B3A8C] px-4 py-2 rounded-md hover:bg-blue-50"
                >
                  Nos Statuts
                </a>
                <Link
                  href="/adhesion"
                  className="text-sm font-semibold text-center bg-[#CC2222] text-white px-5 py-2 rounded-md hover:bg-[#a81b1b] transition-colors"
                >
                  Adhérer maintenant
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
