import { ShieldCheck, Users, Award, BookOpen, TrendingUp } from 'lucide-react';

const values = [
  {
    icon: ShieldCheck,
    title: 'Défense',
    description:
      'Nous défendons les droits et intérêts de tous les personnels administratifs de l\'éducation nationale face aux instances gouvernementales et institutionnelles.',
    color: 'text-[#1B3A8C]',
    bg: 'bg-blue-50',
  },
  {
    icon: TrendingUp,
    title: 'Progrès',
    description:
      'Nous oeuvrons pour l\'amélioration continue des conditions de travail, de la rémunération et du statut professionnel de nos membres.',
    color: 'text-[#CC2222]',
    bg: 'bg-red-50',
  },
  {
    icon: Users,
    title: 'Solidarité',
    description:
      'Ensemble nous sommes plus forts. La solidarité syndicale est au coeur de notre action au service de chaque administratif.',
    color: 'text-[#F5A623]',
    bg: 'bg-amber-50',
  },
  {
    icon: BookOpen,
    title: 'Formation',
    description:
      'Nous accompagnons nos membres à travers des formations professionnelles et des sessions d\'information sur leurs droits.',
    color: 'text-[#1B3A8C]',
    bg: 'bg-blue-50',
  },
];

export default function About() {
  return (
    <section id="apropos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="flex flex-col md:flex-row gap-16 items-start mb-16">
          <div className="md:w-1/2">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              Qui sommes-nous
            </span>
            <h2 className="text-4xl font-black text-[#0D1F4E] leading-tight mb-6">
              Un syndicat au service des administratifs de l&apos;éducation
            </h2>
            <div className="h-1 w-16 bg-[#F5A623] rounded mb-6" />
            <p className="text-gray-600 leading-relaxed mb-4">
              Le <strong className="text-[#1B3A8C]">SYLAD-EDU-NC</strong> est le Syndicat Libre des Administratifs
              de l&apos;Éducation Nationale et Nouvelle Citoyenneté, fondé pour représenter, protéger et
              promouvoir les droits de tous les personnels administratifs du secteur éducatif en
              République Démocratique du Congo.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Présent dans l&apos;ensemble du territoire national, notre syndicat est la voix des
              secrétaires, comptables, gestionnaires et agents administratifs qui font fonctionner
              l&apos;éducation nationale au quotidien.
            </p>
          </div>

          <div className="md:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Réunion SYLAD-EDU-NC"
                className="w-full h-72 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1F4E]/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl px-5 py-3 flex items-center gap-3 shadow-lg">
                  <div className="w-10 h-10 rounded-full bg-[#1B3A8C] flex items-center justify-center flex-shrink-0">
                    <Award size={18} className="text-[#F5A623]" />
                  </div>
                  <div>
                    <p className="text-[#0D1F4E] font-bold text-sm leading-tight">Reconnu officiellement</p>
                    <p className="text-gray-500 text-xs">Enregistré auprès des autorités compétentes de la RDC</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div
                key={i}
                className="group p-6 rounded-2xl border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-300 bg-white"
              >
                <div className={`inline-flex p-3 rounded-xl ${v.bg} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className={v.color} />
                </div>
                <h3 className="text-[#0D1F4E] font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
