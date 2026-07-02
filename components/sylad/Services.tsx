import {
  Scale,
  GraduationCap,
  HeartHandshake,
  FileText,
  Megaphone,
  Clock,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    icon: Scale,
    title: 'Assistance juridique',
    description:
      'Conseil et accompagnement juridique pour tout litige professionnel, recours administratif, et défense de vos droits devant les instances compétentes.',
    link: 'En savoir plus',
    accent: '#1B3A8C',
    bg: 'from-blue-50 to-blue-100/50',
    border: 'border-blue-200',
  },
  {
    icon: GraduationCap,
    title: 'Formation professionnelle',
    description:
      'Accès à des programmes de formation continue et de perfectionnement pour améliorer vos compétences et faire avancer votre carrière.',
    link: 'En savoir plus',
    accent: '#CC2222',
    bg: 'from-red-50 to-red-100/50',
    border: 'border-red-200',
  },
  {
    icon: HeartHandshake,
    title: 'Aide sociale aux membres',
    description:
      'Dispositif de soutien social et de solidarité entre membres en cas de difficultés : maladie, décès, accident, ou situation précaire.',
    link: 'En savoir plus',
    accent: '#F5A623',
    bg: 'from-amber-50 to-amber-100/50',
    border: 'border-amber-200',
  },
  {
    icon: FileText,
    title: 'Négociation collective',
    description:
      'Négociation en votre nom pour l\'amélioration des conventions collectives, des grilles salariales et des conditions de travail.',
    link: 'En savoir plus',
    accent: '#1B3A8C',
    bg: 'from-blue-50 to-blue-100/50',
    border: 'border-blue-200',
  },
  {
    icon: Megaphone,
    title: 'Représentation syndicale',
    description:
      'Représentation officielle des administratifs auprès des directions provinciales, du Ministère, et des partenaires sociaux.',
    link: 'En savoir plus',
    accent: '#CC2222',
    bg: 'from-red-50 to-red-100/50',
    border: 'border-red-200',
  },
  {
    icon: Clock,
    title: 'Défense des droits individuels',
    description:
      'Accompagnement personnalisé pour chaque membre face aux sanctions disciplinaires, aux mutations abusives ou aux violations de droits.',
    link: 'En savoir plus',
    accent: '#F5A623',
    bg: 'from-amber-50 to-amber-100/50',
    border: 'border-amber-200',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
            Nos services
          </span>
          <h2 className="text-4xl font-black text-[#0D1F4E] leading-tight mb-4">
            Ce que nous faisons pour vous
          </h2>
          <div className="h-1 w-16 bg-[#F5A623] rounded mx-auto mb-4" />
          <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
            En tant que membre du SYLAD-EDU-NC, vous bénéficiez d&apos;un ensemble complet de
            services conçus pour protéger et améliorer votre vie professionnelle.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className={`group relative p-6 rounded-2xl border ${s.border} bg-gradient-to-br ${s.bg} hover:shadow-xl transition-all duration-300 flex flex-col`}
              >
                {/* Icon */}
                <div
                  className="inline-flex w-12 h-12 rounded-xl items-center justify-center mb-4 shadow-sm transition-transform group-hover:scale-110 duration-300"
                  style={{ backgroundColor: s.accent }}
                >
                  <Icon size={22} className="text-white" />
                </div>

                <h3 className="text-[#0D1F4E] font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{s.description}</p>

                <button
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold hover:gap-3 transition-all"
                  style={{ color: s.accent }}
                >
                  {s.link} <ArrowRight size={14} />
                </button>

                {/* Decorative accent bar */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: s.accent }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
