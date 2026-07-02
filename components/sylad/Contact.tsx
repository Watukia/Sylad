'use client';

import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Siège national',
    value: 'Kinshasa, République Démocratique du Congo',
    color: '#1B3A8C',
  },
  {
    icon: Phone,
    label: 'Téléphone',
    value: '+243 81 685 6492',
    color: '#CC2222',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'sylad.edu.nc.rdc@gmail.com',
    color: '#F5A623',
  },
  {
    icon: Clock,
    label: 'Heures de bureau',
    value: 'Lun – Ven : 08h00 – 17h00',
    color: '#1B3A8C',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
            Contact
          </span>
          <h2 className="text-4xl font-black text-[#0D1F4E] leading-tight mb-4">
            Contactez-nous
          </h2>
          <div className="h-1 w-16 bg-[#F5A623] rounded mx-auto mb-4" />
          <p className="text-gray-500 max-w-md mx-auto text-sm">
            Notre équipe est disponible pour répondre à toutes vos questions sur l&apos;adhésion,
            les services ou vos droits syndicaux.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Contact info cards */}
          <div className="lg:w-5/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {contactInfo.map((c, i) => {
              const Icon = c.icon;
              return (
                <div
                  key={i}
                  className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${c.color}15` }}
                  >
                    <Icon size={20} style={{ color: c.color }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-0.5">
                      {c.label}
                    </p>
                    <p className="text-gray-800 font-medium text-sm">{c.value}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contact form */}
          <div className="lg:w-7/12 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            <h3 className="text-lg font-bold text-[#0D1F4E] mb-6">Envoyez-nous un message</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    placeholder="Jean Dupont"
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#1B3A8C] focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="jean@exemple.com"
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#1B3A8C] focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                  Sujet
                </label>
                <input
                  type="text"
                  placeholder="Votre sujet"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#1B3A8C] focus:ring-2 focus:ring-blue-100 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Écrivez votre message ici…"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#1B3A8C] focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#1B3A8C] hover:bg-[#0D1F4E] text-white font-semibold py-3 rounded-lg transition-colors shadow-md"
              >
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
