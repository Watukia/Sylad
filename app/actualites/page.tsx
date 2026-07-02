import type { Metadata } from 'next';
import PageBanner from '@/components/sylad/PageBanner';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Actualités',
  description:
    'Toutes les actualités, communiqués et informations du SYLAD-EDU-NC, syndicat des administratifs de l\'éducation.',
};

const categories = ['Tous', 'Communiqués', 'Actions syndicales', 'Formations', 'Événements', 'Résultats'];

const articles = [
  {
    id: 1,
    category: 'Communiqué',
    catColor: 'bg-blue-100 text-[#1B3A8C]',
    date: '28 juin 2026',
    title: 'Visite du Président National au Sud-Ubangi 1',
    excerpt:
      'Le Président National du SYLAD-EDU-NC a effectué une visite officielle dans la province du Sud-Ubangi pour rencontrer les membres locaux et renforcer la structure syndicale dans la région.',
    img: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=700',
    featured: true,
  },
  {
    id: 2,
    category: 'Action syndicale',
    catColor: 'bg-red-100 text-[#CC2222]',
    date: '15 juin 2026',
    title: 'Négociations sur les conditions salariales du personnel administratif',
    excerpt:
      'Le SYLAD-EDU-NC a engagé des négociations formelles avec le Ministère de l\'Éducation Nationale concernant la revalorisation des salaires et l\'amélioration des conditions de travail des administratifs.',
    img: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=700',
    featured: false,
  },
  {
    id: 3,
    category: 'Formation',
    catColor: 'bg-amber-100 text-[#C67F0A]',
    date: '5 juin 2026',
    title: 'Séminaire de formation sur les droits syndicaux à Kinshasa',
    excerpt:
      'Un séminaire de deux jours a été organisé à Kinshasa pour former les délégués syndicaux sur leurs droits, leurs obligations et les procédures de défense des membres.',
    img: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=700',
    featured: false,
  },
  {
    id: 4,
    category: 'Événement',
    catColor: 'bg-green-100 text-green-700',
    date: '20 mai 2026',
    title: 'Célébration de la Journée internationale du travail avec nos membres',
    excerpt:
      'À l\'occasion du 1er mai, le SYLAD-EDU-NC a organisé une grande cérémonie rassemblant plus de 150 membres dans la capitale pour célébrer ensemble la solidarité ouvrière.',
    img: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=700',
    featured: false,
  },
  {
    id: 5,
    category: 'Résultat',
    catColor: 'bg-purple-100 text-purple-700',
    date: '10 mai 2026',
    title: 'Victoire syndicale : régularisation de 80 agents administratifs',
    excerpt:
      'Grâce aux démarches du SYLAD-EDU-NC, 80 agents administratifs de l\'enseignement général ont été régularisés dans leur situation administrative et bénéficieront désormais de leurs droits complets.',
    img: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=700',
    featured: false,
  },
  {
    id: 6,
    category: 'Communiqué',
    catColor: 'bg-blue-100 text-[#1B3A8C]',
    date: '2 mai 2026',
    title: 'Communiqué : Position du SYLAD-EDU-NC sur la réforme administrative',
    excerpt:
      'Le bureau national du SYLAD-EDU-NC publie sa position officielle concernant le projet de réforme de l\'administration scolaire annoncé par le gouvernement, et formule des recommandations.',
    img: 'https://images.pexels.com/photos/3184654/pexels-photo-3184654.jpeg?auto=compress&cs=tinysrgb&w=700',
    featured: false,
  },
];

const featured = articles.find((a) => a.featured);
const rest = articles.filter((a) => !a.featured);

export default function ActualitesPage() {
  return (
    <>
      <PageBanner
        title="Actualités"
        subtitle="Toutes les informations, communiqués et résultats de votre syndicat."
        breadcrumbs={[{ label: 'Actualités' }]}
        accent="#CC2222"
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Category filter (static) */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((cat, i) => (
              <span
                key={cat}
                className={`px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                  i === 0
                    ? 'bg-[#1B3A8C] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-[#1B3A8C]'
                }`}
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Featured article */}
          {featured && (
            <div className="mb-12 bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row">
              <div className="md:w-2/5 overflow-hidden">
                <img
                  src={featured.img}
                  alt={featured.title}
                  className="w-full h-64 md:h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="md:w-3/5 p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${featured.catColor}`}>
                    {featured.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#F5A623] bg-amber-50 px-2.5 py-1 rounded-full">
                    À la une
                  </span>
                </div>
                <h2 className="text-2xl font-black text-[#0D1F4E] mb-3 leading-tight">
                  {featured.title}
                </h2>
                <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-4">
                  <Calendar size={12} /> {featured.date}
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{featured.excerpt}</p>
                <button className="inline-flex items-center gap-2 bg-[#1B3A8C] text-white font-semibold text-sm px-5 py-2.5 rounded-lg w-fit hover:bg-[#0D1F4E] transition-colors">
                  Lire l&apos;article <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* Article grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((a) => (
              <article
                key={a.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={a.img}
                    alt={a.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${a.catColor}`}>
                      <Tag size={10} /> {a.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-3">
                    <Calendar size={12} /> {a.date}
                  </div>
                  <h3 className="text-[#0D1F4E] font-bold text-base leading-snug mb-3 group-hover:text-[#1B3A8C] transition-colors flex-1">
                    {a.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{a.excerpt}</p>
                  <button className="mt-4 inline-flex items-center gap-1.5 text-[#1B3A8C] text-sm font-semibold hover:gap-2.5 transition-all w-fit">
                    Lire la suite <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Load more */}
          <div className="text-center mt-12">
            <button className="border-2 border-[#1B3A8C] text-[#1B3A8C] font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors text-sm">
              Charger plus d&apos;articles
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
