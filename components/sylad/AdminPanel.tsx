'use client';

import { useEffect, useMemo, useState } from 'react';
import { Lock, LogOut, Plus, Trash2, Pencil, Sparkles, Users, Newspaper } from 'lucide-react';

type Adherent = {
  id?: string;
  nom: string;
  prenom: string;
  poste: string;
  etablissement: string;
  email: string;
  telephone: string;
  piece_identite_url?: string;
  justificatif_url?: string;
  statut?: string;
  created_at?: string;
};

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

type PublicationForm = {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  featured: boolean;
  image: string;
};

const STORAGE_KEY = 'sylad-publications';
const ADMIN_STORAGE_KEY = 'sylad-admin-auth';
const DEFAULT_PASSWORD = 'sylad2026';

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

const emptyForm: PublicationForm = {
  title: '',
  excerpt: '',
  content: '',
  category: 'Communiqué',
  date: new Date().toLocaleDateString('fr-FR'),
  featured: false,
  image: '',
};

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [publications, setPublications] = useState<Publication[]>([]);
  const [form, setForm] = useState<PublicationForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [adherents, setAdherents] = useState<Adherent[]>([]);
  const [loadingMembers, setLoadingMembers] = useState(true);
  const [membersError, setMembersError] = useState('');

  useEffect(() => {
    const savedPublications = localStorage.getItem(STORAGE_KEY);
    if (savedPublications) {
      try {
        setPublications(JSON.parse(savedPublications));
      } catch {
        setPublications(defaultPublications);
      }
    } else {
      setPublications(defaultPublications);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPublications));
    }

    const isAllowed = sessionStorage.getItem(ADMIN_STORAGE_KEY) === 'true';
    setIsAuthenticated(isAllowed);
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;

    const loadAdherents = () => {
      setLoadingMembers(true);
      setMembersError('');
      try {
        const saved = window.localStorage.getItem('sylad-members');
        const parsed = saved ? (JSON.parse(saved) as Adherent[]) : [];
        setAdherents(parsed);
      } catch (error) {
        setMembersError(error instanceof Error ? error.message : 'Impossible de charger les adhérents.');
      } finally {
        setLoadingMembers(false);
      }
    };

    loadAdherents();
  }, [isAuthenticated]);

  useEffect(() => {
    if (publications.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(publications));
    }
  }, [publications]);

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    const correctPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || DEFAULT_PASSWORD;
    if (password === correctPassword) {
      sessionStorage.setItem(ADMIN_STORAGE_KEY, 'true');
      setIsAuthenticated(true);
      setLoginError('');
      setPassword('');
    } else {
      setLoginError('Mot de passe incorrect.');
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const nextPublication: Publication = {
      id: editingId || `publication-${Date.now()}`,
      title: form.title.trim(),
      excerpt: form.excerpt.trim(),
      content: form.content.trim(),
      category: form.category.trim() || 'Communiqué',
      date: form.date || new Date().toLocaleDateString('fr-FR'),
      featured: form.featured,
      image: form.image.trim(),
    };

    if (!nextPublication.title || !nextPublication.excerpt || !nextPublication.content) return;

    setPublications((current) => {
      const existing = current.filter((item) => item.id !== nextPublication.id);
      return [nextPublication, ...existing].sort((a, b) => Number(b.featured) - Number(a.featured));
    });
    resetForm();
  };

  const handleEdit = (publication: Publication) => {
    setEditingId(publication.id);
    setForm({
      title: publication.title,
      excerpt: publication.excerpt,
      content: publication.content,
      category: publication.category,
      date: publication.date,
      featured: publication.featured,
      image: publication.image,
    });
  };

  const handleDelete = (publicationId: string) => {
    setPublications((current) => current.filter((item) => item.id !== publicationId));
  };

  const logout = () => {
    sessionStorage.removeItem(ADMIN_STORAGE_KEY);
    setIsAuthenticated(false);
  };

  const stats = useMemo(() => ({
    totalPublications: publications.length,
    featured: publications.filter((item) => item.featured).length,
    members: adherents.length,
  }), [publications, adherents]);

  if (!isAuthenticated) {
    return (
      <section className="min-h-screen bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-[#F5A623] p-3 text-[#0D1F4E]">
              <Lock size={20} />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-blue-200">Espace admin</p>
              <h1 className="text-2xl font-black">Connexion</h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block text-sm font-medium text-slate-200">
              Mot de passe
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none ring-0"
                placeholder="Entrez le mot de passe"
              />
            </label>
            {loginError && <p className="text-sm text-red-300">{loginError}</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#CC2222] px-4 py-3 font-semibold text-white transition hover:bg-[#a81b1b]"
            >
              Se connecter
            </button>
          </form>
          <p className="mt-4 text-xs text-slate-400">
            Par défaut, le mot de passe est <span className="font-semibold text-slate-200">sylad2026</span>. Vous pouvez le personnaliser via la variable d’environnement <span className="font-semibold text-slate-200">NEXT_PUBLIC_ADMIN_PASSWORD</span>.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/10 p-6 shadow-xl backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-200">Administration</p>
            <h1 className="text-3xl font-black">Gestion des publications & adhésions</h1>
            <p className="mt-2 text-sm text-slate-300">Ajoutez des publications visibles sur le site et consultez les membres déjà adhérés.</p>
          </div>
          <button
            onClick={logout}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            <LogOut size={16} /> Déconnexion
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
            <div className="mb-3 flex items-center gap-2 text-[#F5A623]">
              <Newspaper size={18} />
              <span className="text-sm font-semibold">Publications</span>
            </div>
            <p className="text-3xl font-black">{stats.totalPublications}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
            <div className="mb-3 flex items-center gap-2 text-[#F5A623]">
              <Sparkles size={18} />
              <span className="text-sm font-semibold">À la une</span>
            </div>
            <p className="text-3xl font-black">{stats.featured}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
            <div className="mb-3 flex items-center gap-2 text-[#F5A623]">
              <Users size={18} />
              <span className="text-sm font-semibold">Adhérents</span>
            </div>
            <p className="text-3xl font-black">{stats.members}</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black">Publier une actualité</h2>
                <p className="text-sm text-slate-400">Rédigez et gérez les publications qui apparaissent sur la page Actualités.</p>
              </div>
              <button
                onClick={resetForm}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
              >
                <Plus size={16} /> Nouveau
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block text-sm font-medium text-slate-200">
                  Titre
                  <input
                    value={form.title}
                    onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none"
                    placeholder="Titre de la publication"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-200">
                  Catégorie
                  <input
                    value={form.category}
                    onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none"
                    placeholder="Communiqué"
                  />
                </label>
              </div>

              <label className="block text-sm font-medium text-slate-200">
                Résumé
                <textarea
                  value={form.excerpt}
                  onChange={(event) => setForm((current) => ({ ...current, excerpt: event.target.value }))}
                  className="mt-2 min-h-[90px] w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none"
                  placeholder="Résumé court"
                />
              </label>

              <label className="block text-sm font-medium text-slate-200">
                Contenu
                <textarea
                  value={form.content}
                  onChange={(event) => setForm((current) => ({ ...current, content: event.target.value }))}
                  className="mt-2 min-h-[140px] w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none"
                  placeholder="Détails de la publication"
                />
              </label>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="block text-sm font-medium text-slate-200">
                  Date
                  <input
                    value={form.date}
                    onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-200">
                  Image (URL)
                  <input
                    value={form.image}
                    onChange={(event) => setForm((current) => ({ ...current, image: event.target.value }))}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none"
                    placeholder="https://..."
                  />
                </label>
              </div>

              <label className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-slate-200">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(event) => setForm((current) => ({ ...current, featured: event.target.checked }))}
                  className="h-4 w-4 rounded border-white/20 bg-slate-900"
                />
                Mettre en avant sur la page Actualités
              </label>

              <button type="submit" className="w-full rounded-xl bg-[#1B3A8C] px-4 py-3 font-semibold text-white transition hover:bg-[#142c6d]">
                {editingId ? 'Mettre à jour la publication' : 'Publier'}
              </button>
            </form>

            <div className="mt-8 space-y-3">
              {publications.map((publication) => (
                <div key={publication.id} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{publication.title}</p>
                      <p className="mt-1 text-sm text-slate-400">{publication.excerpt}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(publication)} className="rounded-lg bg-slate-800 p-2 text-slate-200">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => handleDelete(publication.id)} className="rounded-lg bg-[#CC2222]/80 p-2 text-white">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
            <div className="mb-5">
              <h2 className="text-xl font-black">Membres ayant adhéré</h2>
              <p className="text-sm text-slate-400">Liste des personnes déjà enregistrées via le formulaire d’adhésion.</p>
            </div>

            {loadingMembers ? (
              <p className="text-sm text-slate-400">Chargement…</p>
            ) : membersError ? (
              <p className="text-sm text-red-300">{membersError}</p>
            ) : adherents.length === 0 ? (
              <p className="text-sm text-slate-400">Aucun adhérent enregistré pour le moment.</p>
            ) : (
              <div className="max-h-[640px] space-y-3 overflow-auto pr-2">
                {adherents.map((member) => (
                  <div key={member.id ?? `${member.email}-${member.telephone}`} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-white">{member.prenom} {member.nom}</p>
                        <p className="text-sm text-slate-400">{member.poste} • {member.etablissement}</p>
                        <p className="mt-2 text-sm text-slate-400">{member.email}</p>
                        <p className="text-sm text-slate-400">{member.telephone}</p>
                      </div>
                      <span className="rounded-full bg-[#F5A623]/20 px-3 py-1 text-xs font-semibold text-[#F5A623]">
                        {member.statut || 'En attente'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
