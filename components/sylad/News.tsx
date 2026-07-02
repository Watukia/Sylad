'use client';

import { Calendar, ArrowRight, Tag } from 'lucide-react';

const news = [
  {
    id: 1,
    category: 'Communiqué',
    categoryColor: 'bg-blue-100 text-[#1B3A8C]',
    date: '28 juin 2026',
    title: 'Visite du Président National au Sud-Ubangi 1',
    excerpt:
      'Le Président National du SYLAD-EDU-NC a effectué une visite officielle dans la province du Sud-Ubangi pour rencontrer les membres locaux et renforcer la structure syndicale dans la région.',
    image:
      'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 2,
    category: 'Action syndicale',
    categoryColor: 'bg-red-100 text-[#CC2222]',
    date: '15 juin 2026',
    title: 'Négociations sur les conditions salariales du personnel administratif',
    excerpt:
      'Le SYLAD-EDU-NC a engagé des négociations formelles avec le Ministère de l\'Éducation Nationale concernant la revalorisation des salaires et l\'amélioration des conditions de travail.',
    image:
      'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 3,
    category: 'Formation',
    categoryColor: 'bg-amber-100 text-[#C67F0A]',
    date: '5 juin 2026',
    title: 'Séminaire de formation sur les droits syndicaux à Kinshasa',
    excerpt:
      'Un séminaire de deux jours a été organisé à Kinshasa pour former les délégués syndicaux sur leurs droits, leurs obligations et les procédures de défense des membres.',
    image:
      'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function News() {
  return (
    <section id="actualites" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#CC2222] mb-3">
              Actualités
            </span>
            <h2 className="text-4xl font-black text-[#0D1F4E] leading-tight">
              L&apos;actualité du syndicat
            </h2>
            <div className="h-1 w-16 bg-[#F5A623] rounded mt-4" />
          </div>
          <button className="inline-flex items-center gap-2 text-[#1B3A8C] font-semibold text-sm hover:gap-3 transition-all">
            Toutes les actualités <ArrowRight size={16} />
          </button>
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((article, i) => (
            <article
              key={article.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${article.categoryColor}`}>
                    <Tag size={10} />
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-3">
                  <Calendar size={12} />
                  <span>{article.date}</span>
                </div>
                <h3 className="text-[#0D1F4E] font-bold text-lg leading-snug mb-3 group-hover:text-[#1B3A8C] transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{article.excerpt}</p>
                <button className="mt-4 inline-flex items-center gap-1.5 text-[#1B3A8C] text-sm font-semibold hover:gap-2.5 transition-all">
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
