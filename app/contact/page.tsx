import type { Metadata } from 'next';
import PageBanner from '@/components/sylad/PageBanner';
import Contact from '@/components/sylad/Contact';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contactez le SYLAD-EDU-NC pour toute question sur l\'adhésion, les services syndicaux ou vos droits professionnels.',
};

const sections = [
  {
    province: 'Kinshasa (Siège National)',
    address: 'Kinshasa, République Démocratique du Congo',
    phone: '+243 81 685 6492',
    email: 'sylad.edu.nc.rdc@gmail.com',
  },
  {
    province: 'Nord-Kivu',
    address: 'Goma, Nord-Kivu',
    phone: '+243 81 685 6492',
    email: 'sylad.edu.nc.rdc@gmail.com',
  },
  {
    province: 'Haut-Katanga',
    address: 'Lubumbashi, Haut-Katanga',
    phone: '+243 81 685 6492',
    email: 'sylad.edu.nc.rdc@gmail.com',
  },
  {
    province: 'Sud-Ubangi',
    address: 'Gemena, Sud-Ubangi',
    phone: '+243 81 685 6492',
    email: 'sylad.edu.nc.rdc@gmail.com',
  },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contactez-nous"
        subtitle="Notre équipe est à votre disposition pour répondre à toutes vos questions."
        breadcrumbs={[{ label: 'Contact' }]}
        accent="#1B3A8C"
      />

      {/* Contact form & info */}
      <Contact />

      {/* Sections provinciales */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              Sections provinciales
            </span>
            <h2 className="text-3xl font-black text-[#0D1F4E]">Nos bureaux en province</h2>
            <div className="h-1 w-14 bg-[#F5A623] rounded mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sections.map((s, i) => (
              <div
                key={i}
                className="bg-[#F8FAFC] border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-[#1B3A8C]" />
                  <h3 className="text-[#0D1F4E] font-bold text-sm">{s.province}</h3>
                </div>
                <div className="space-y-2 text-xs text-gray-500">
                  <p className="leading-relaxed">{s.address}</p>
                  <a href="tel:+243816856492" className="block hover:text-[#1B3A8C] transition-colors font-medium">
                    {s.phone}
                  </a>
                  <a href="mailto:sylad.edu.nc.rdc@gmail.com" className="block hover:text-[#1B3A8C] transition-colors">
                    {s.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
