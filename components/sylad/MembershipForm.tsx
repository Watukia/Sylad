'use client';

import { useState, useRef, DragEvent } from 'react';
import {
  User,
  Briefcase,
  Mail,
  Phone,
  Building2,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronRight,
  ChevronLeft,
  X,
  ImageIcon,
} from 'lucide-react';
import { supabase, type Adherent } from '@/lib/supabase';

type Step = 1 | 2 | 3;

type FormData = {
  nom: string;
  prenom: string;
  poste: string;
  etablissement: string;
  email: string;
  telephone: string;
  pieceIdentite: File | null;
  justificatif: File | null;
};

type FieldError = Partial<Record<keyof FormData, string>>;

const ACCEPTED = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

function FileDropZone({
  label,
  hint,
  file,
  onFile,
  error,
}: {
  label: string;
  hint: string;
  file: File | null;
  onFile: (f: File) => void;
  error?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const validate = (f: File): string | null => {
    if (!ACCEPTED.includes(f.type)) return 'Format non accepté (PDF, JPG, PNG uniquement)';
    if (f.size > MAX_SIZE) return 'Fichier trop volumineux (max 10 Mo)';
    return null;
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f && !validate(f)) onFile(f);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f && !validate(f)) onFile(f);
  };

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => !file && inputRef.current?.click()}
        className={`drop-zone rounded-xl p-6 cursor-pointer transition-all duration-200 ${
          dragging ? 'drag-over' : ''
        } ${file ? 'border-green-300 bg-green-50 cursor-default' : ''} ${
          error ? 'border-red-300 bg-red-50' : ''
        }`}
      >
        {file ? (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
              {file.type.startsWith('image/') ? (
                <ImageIcon size={18} className="text-green-600" />
              ) : (
                <FileText size={18} className="text-green-600" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">{file.name}</p>
              <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(0)} Ko</p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (inputRef.current) inputRef.current.value = '';
                onFile(null as unknown as File);
              }}
              className="w-7 h-7 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center transition-colors"
            >
              <X size={14} className="text-red-600" />
            </button>
          </div>
        ) : (
          <div className="text-center py-2">
            <Upload size={28} className="text-[#1B3A8C] mx-auto mb-2 opacity-70" />
            <p className="text-sm font-medium text-gray-700">
              Glissez le fichier ici ou{' '}
              <span className="text-[#1B3A8C] underline">parcourir</span>
            </p>
            <p className="text-xs text-gray-400 mt-1">{hint}</p>
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
          <AlertCircle size={12} /> {error}
        </p>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED.join(',')}
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}

function StepIndicator({ step }: { step: Step }) {
  const steps = [
    { n: 1, label: 'Informations' },
    { n: 2, label: 'Documents' },
    { n: 3, label: 'Confirmation' },
  ];
  return (
    <div className="flex items-center mb-10">
      {steps.map((s, i) => (
        <div key={s.n} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center gap-1">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                step > s.n
                  ? 'bg-green-500 text-white'
                  : step === s.n
                  ? 'bg-[#1B3A8C] text-white shadow-md shadow-blue-200'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {step > s.n ? <CheckCircle2 size={16} /> : s.n}
            </div>
            <span
              className={`text-xs font-medium hidden sm:block ${
                step === s.n ? 'text-[#1B3A8C]' : 'text-gray-400'
              }`}
            >
              {s.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`step-line mx-2 mb-5 sm:mb-0 ${step > s.n ? 'active' : ''}`} />
          )}
        </div>
      ))}
    </div>
  );
}

function InputField({
  label,
  id,
  icon: Icon,
  error,
  ...props
}: {
  label: string;
  id: string;
  icon: React.ElementType;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label} <span className="text-red-500">*</span>
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Icon size={16} className="text-gray-400" />
        </div>
        <input
          id={id}
          className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg outline-none transition-all ${
            error
              ? 'border-red-300 bg-red-50 focus:ring-2 focus:ring-red-200'
              : 'border-gray-200 bg-white focus:border-[#1B3A8C] focus:ring-2 focus:ring-blue-100'
          }`}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
          <AlertCircle size={12} /> {error}
        </p>
      )}
    </div>
  );
}

export default function MembershipForm() {
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [form, setForm] = useState<FormData>({
    nom: '',
    prenom: '',
    poste: '',
    etablissement: '',
    email: '',
    telephone: '',
    pieceIdentite: null,
    justificatif: null,
  });
  const [errors, setErrors] = useState<FieldError>({});

  const set = (k: keyof FormData, v: string | File | null) =>
    setForm((f) => ({ ...f, [k]: v }));

  const validateStep1 = (): boolean => {
    const e: FieldError = {};
    if (!form.nom.trim()) e.nom = 'Le nom est requis';
    if (!form.prenom.trim()) e.prenom = 'Le prénom est requis';
    if (!form.poste.trim()) e.poste = 'Le poste est requis';
    if (!form.etablissement.trim()) e.etablissement = "L'établissement est requis";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Email invalide';
    if (!form.telephone.trim()) e.telephone = 'Le téléphone est requis';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = (): boolean => {
    const e: FieldError = {};
    if (!form.pieceIdentite) e.pieceIdentite = 'La pièce d\'identité est requise';
    if (!form.justificatif) e.justificatif = 'Le justificatif professionnel est requis';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const uploadFile = async (file: File, folder: string): Promise<string> => {
    const ext = file.name.split('.').pop();
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage
      .from('documents-adhesions')
      .upload(path, file, { cacheControl: '3600', upsert: false });
    if (error) throw new Error(error.message);
    return path;
  };

  const handleSubmit = async () => {
    if (!validateStep2()) return;
    setLoading(true);
    setSubmitError('');
    try {
      const [pieceUrl, justifUrl] = await Promise.all([
        uploadFile(form.pieceIdentite!, 'pieces-identite'),
        uploadFile(form.justificatif!, 'justificatifs'),
      ]);

      const payload: Adherent = {
        nom: form.nom.trim(),
        prenom: form.prenom.trim(),
        poste: form.poste.trim(),
        etablissement: form.etablissement.trim(),
        email: form.email.trim().toLowerCase(),
        telephone: form.telephone.trim(),
        piece_identite_url: pieceUrl,
        justificatif_url: justifUrl,
      };

      const { error } = await supabase.from('adherents').insert(payload);
      if (error) throw new Error(error.message);

      const storedMembers = window.localStorage.getItem('sylad-members');
      const parsedMembers = storedMembers ? (JSON.parse(storedMembers) as Adherent[]) : [];
      const nextMembers = [
        { ...payload, id: crypto.randomUUID?.() ?? `${Date.now()}` },
        ...parsedMembers.filter((member) => member.email !== payload.email),
      ].slice(0, 100);
      window.localStorage.setItem('sylad-members', JSON.stringify(nextMembers));

      setStep(3);
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error ? err.message : 'Une erreur est survenue. Veuillez réessayer.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="adhesion" className="py-20 bg-gradient-to-br from-[#0D1F4E] via-[#1B3A8C] to-[#0D1F4E]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left: Info panel */}
          <div className="lg:w-5/12 lg:sticky lg:top-24">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F5A623] mb-3">
              Rejoindre le syndicat
            </span>
            <h2 className="text-4xl font-black text-white leading-tight mb-6">
              Adhérez en ligne en quelques minutes
            </h2>
            <div className="h-1 w-16 bg-[#F5A623] rounded mb-8" />
            <p className="text-blue-200 leading-relaxed mb-8">
              Rejoignez des centaines d&apos;administratifs qui font confiance au SYLAD-EDU-NC pour défendre
              leurs droits. L&apos;adhésion est simple, rapide et sécurisée.
            </p>
            <div className="space-y-4">
              {[
                { n: '01', title: 'Informations personnelles', desc: 'Remplissez votre profil professionnel' },
                { n: '02', title: 'Documents requis', desc: 'Téléversez vos pièces justificatives' },
                { n: '03', title: 'Confirmation', desc: 'Votre dossier est transmis au syndicat' },
              ].map((item) => (
                <div key={item.n} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 text-[#F5A623] font-black text-sm">
                    {item.n}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{item.title}</p>
                    <p className="text-blue-300 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form card */}
          <div className="lg:w-7/12 w-full">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <StepIndicator step={step} />

              {/* Step 1 */}
              {step === 1 && (
                <div className="animate-fadeIn">
                  <h3 className="text-xl font-bold text-[#0D1F4E] mb-1">Informations personnelles</h3>
                  <p className="text-gray-500 text-sm mb-6">Toutes les informations sont requises.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <InputField
                      label="Nom"
                      id="nom"
                      icon={User}
                      placeholder="Dupont"
                      value={form.nom}
                      onChange={(e) => set('nom', e.target.value)}
                      error={errors.nom}
                    />
                    <InputField
                      label="Prénom"
                      id="prenom"
                      icon={User}
                      placeholder="Jean"
                      value={form.prenom}
                      onChange={(e) => set('prenom', e.target.value)}
                      error={errors.prenom}
                    />
                    <InputField
                      label="Poste / Fonction"
                      id="poste"
                      icon={Briefcase}
                      placeholder="Secrétaire administratif"
                      value={form.poste}
                      onChange={(e) => set('poste', e.target.value)}
                      error={errors.poste}
                    />
                    <InputField
                      label="Établissement"
                      id="etablissement"
                      icon={Building2}
                      placeholder="École / Institution"
                      value={form.etablissement}
                      onChange={(e) => set('etablissement', e.target.value)}
                      error={errors.etablissement}
                    />
                    <InputField
                      label="Adresse e-mail"
                      id="email"
                      type="email"
                      icon={Mail}
                      placeholder="jean.dupont@exemple.com"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      error={errors.email}
                    />
                    <InputField
                      label="Téléphone"
                      id="telephone"
                      type="tel"
                      icon={Phone}
                      placeholder="+243 81 000 0000"
                      value={form.telephone}
                      onChange={(e) => set('telephone', e.target.value)}
                      error={errors.telephone}
                    />
                  </div>
                  <button
                    onClick={() => { if (validateStep1()) setStep(2); }}
                    className="w-full flex items-center justify-center gap-2 bg-[#1B3A8C] hover:bg-[#0D1F4E] text-white font-semibold py-3 rounded-lg transition-colors shadow-md"
                  >
                    Étape suivante <ChevronRight size={18} />
                  </button>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div className="animate-fadeIn">
                  <h3 className="text-xl font-bold text-[#0D1F4E] mb-1">Documents obligatoires</h3>
                  <p className="text-gray-500 text-sm mb-6">
                    Formats acceptés : PDF, JPG, PNG — 10 Mo maximum par fichier.
                  </p>
                  <div className="space-y-5 mb-6">
                    <FileDropZone
                      label="Pièce d'identité (carte nationale, passeport…)"
                      hint="PDF, JPG ou PNG — max 10 Mo"
                      file={form.pieceIdentite}
                      onFile={(f) => set('pieceIdentite', f)}
                      error={errors.pieceIdentite}
                    />
                    <FileDropZone
                      label="Justificatif professionnel ou dernier bulletin de paie"
                      hint="PDF, JPG ou PNG — max 10 Mo"
                      file={form.justificatif}
                      onFile={(f) => set('justificatif', f)}
                      error={errors.justificatif}
                    />
                  </div>

                  {submitError && (
                    <div className="mb-4 flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-red-700 text-sm">
                      <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={() => setStep(1)}
                      className="flex items-center gap-2 border border-gray-200 text-gray-600 font-semibold py-3 px-5 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <ChevronLeft size={18} /> Retour
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={loading}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#CC2222] hover:bg-[#a81b1b] text-white font-semibold py-3 rounded-lg transition-colors shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Envoi en cours…
                        </>
                      ) : (
                        <>
                          Soumettre ma demande <ChevronRight size={18} />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3 — Success */}
              {step === 3 && (
                <div className="text-center py-8 animate-fadeIn">
                  <div className="inline-flex w-20 h-20 rounded-full bg-green-100 items-center justify-center mb-6">
                    <CheckCircle2 size={40} className="text-green-600" />
                  </div>
                  <h3 className="text-2xl font-black text-[#0D1F4E] mb-3">
                    Demande envoyée avec succès !
                  </h3>
                  <p className="text-gray-500 leading-relaxed max-w-sm mx-auto mb-6 text-sm">
                    Votre dossier d&apos;adhésion a bien été reçu par le <strong>SYLAD-EDU-NC</strong>.
                    Un responsable examinera votre candidature et vous contactera par e-mail dans les plus brefs délais.
                  </p>
                  <div className="bg-[#EBF2FF] rounded-xl px-5 py-4 text-left max-w-sm mx-auto mb-8">
                    <p className="text-xs font-bold text-[#1B3A8C] uppercase tracking-wide mb-2">Récapitulatif</p>
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">{form.prenom} {form.nom}</span> — {form.poste}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{form.etablissement}</p>
                    <p className="text-xs text-gray-500">{form.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      setStep(1);
                      setForm({
                        nom: '', prenom: '', poste: '', etablissement: '',
                        email: '', telephone: '', pieceIdentite: null, justificatif: null,
                      });
                      setErrors({});
                    }}
                    className="text-sm text-[#1B3A8C] font-semibold hover:underline"
                  >
                    Soumettre une autre demande
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
