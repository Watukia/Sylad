'use client';

import { useEffect, useMemo, useState } from 'react';
import { Calendar, Tag, ArrowRight } from 'lucide-react';

type Publication = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  featured: boolean;
  image: string;
};

const STORAGE_KEY = 'sylad-publications';

const defaultPublications: Publication[] = [
  {
    id: 'default-1',
    title: 'Visite du Président National au Sud-Ubangi',
    excerpt:
      'Le Président National du SYLAD-EDU-NC a effectué une visite officielle dans la province du Sud-Ubangi pour rencontrer les membres locaux.',
    content:
      'Le Président National du SYLAD-EDU-NC a renforcé la présence syndicale dans la région et a échangé avec les membres locaux sur les priorités du mouvement.',
    category: 'Communiqué',
    date: '28 juin 2026',
    featured: true,
    image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=700',
  },
  {
    id: 'default-2',
    title: 'Négociations sur les conditions salariales',
    excerpt:
      'Des négociations formelles ont été lancées avec le ministère pour améliorer les conditions de travail des administratifs.',
    content:
      'Le bureau national poursuit ses négociations concernant la revalorisation des salaires et la clarification des statuts.',
    category: 'Action syndicale',
    date: '15 juin 2026',
    featured: false,
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=700',
  },
];

export default function PublicationsFeed() {
  const [publications, setPublications] = useState<Publication[]>(defaultPublications);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Publication[];
        if (parsed.length) {
          setPublications(parsed);
        }
      } catch {
        setPublications(defaultPublications);
      }
    }
  }, []);

  const categories = useMemo(() => ['Tous', ...Array.from(new Set(publications.map((item) => item.category)))], [publications]);
  const featured = publications.find((item) => item.featured) ?? publications[0];
  const rest = publications.filter((item) => item.id !== featured?.id);

  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-wrap gap-2">
          {categories.map((cat, index) => (
            <span
              key={cat}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                index === 0
                  ? 'bg-[#1B3A8C] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-[#1B3A8C]'
              }`}
            >
              {cat}
            </span>
          ))}
        </div>

        {featured && (
          <div className="mb-12 flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl md:flex-row">
            <div className="overflow-hidden md:w-2/5">
              <img
                src={featured.image || 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=700'}
                alt={featured.title}
                className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105 md:h-full"
              />
            </div>
            <div className="flex flex-col justify-center p-8 md:w-3/5">
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-[#1B3A8C]">
                  {featured.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-[#F5A623]">
                  À la une
                </span>
              </div>
              <h2 className="mb-3 text-2xl font-black leading-tight text-[#0D1F4E]">{featured.title}</h2>
              <div className="mb-4 flex items-center gap-1.5 text-xs text-gray-400">
                <Calendar size={12} /> {featured.date}
              </div>
              <p className="mb-6 text-sm leading-relaxed text-gray-500">{featured.excerpt}</p>
              <button className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#1B3A8C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D1F4E]">
                Lire l&apos;article <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((item) => (
            <article key={item.id} className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image || 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=700'}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#1B3A8C]">
                    <Tag size={10} /> {item.category}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-1.5 text-xs text-gray-400">
                  <Calendar size={12} /> {item.date}
                </div>
                <h3 className="mb-3 flex-1 text-base font-bold leading-snug text-[#0D1F4E] transition-colors group-hover:text-[#1B3A8C]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500 line-clamp-3">{item.excerpt}</p>
                <button className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#1B3A8C] transition-all hover:gap-2.5">
                  Lire la suite <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
