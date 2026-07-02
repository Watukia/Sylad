import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Adherent = {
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
