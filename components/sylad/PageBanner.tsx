import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

type Crumb = { label: string; href?: string };

type Props = {
  title: string;
  subtitle?: string;
  breadcrumbs: Crumb[];
  accent?: string;
};

export default function PageBanner({ title, subtitle, breadcrumbs, accent = '#F5A623' }: Props) {
  return (
    <div className="relative overflow-hidden bg-[#0D1F4E] py-14">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-10 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200)',
        }}
      />
      {/* Flag accent bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 flex">
        <div className="flex-1 bg-[#0060A9]" />
        <div className="w-16 bg-[#F5A623]" />
        <div className="flex-1 bg-[#CC2222]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-blue-200 mb-4" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
            <Home size={12} /> Accueil
          </Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <ChevronRight size={12} className="text-blue-400" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-white transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {/* Title */}
        <div style={{ borderLeft: `4px solid ${accent}` }} className="pl-5">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">{title}</h1>
          {subtitle && <p className="text-blue-200 text-sm max-w-xl">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
