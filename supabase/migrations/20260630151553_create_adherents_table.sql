/*
# Create adherents table for SYLAD-EDU-NC membership system

## Purpose
Stores membership applications submitted via the online form.

## New Tables

### `adherents`
Stores personal, professional, and document information for each membership applicant.

| Column | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| nom | text | Last name |
| prenom | text | First name |
| poste | text | Job title / position |
| etablissement | text | School or institution name |
| email | text | Contact email |
| telephone | text | Phone number |
| piece_identite_url | text | URL of uploaded ID document in Storage |
| justificatif_url | text | URL of uploaded professional document / pay slip |
| statut | text | Application status: 'en_attente', 'approuve', 'rejete' |
| created_at | timestamptz | Submission timestamp |

## Security
- RLS enabled on `adherents`.
- Public (anon + authenticated) INSERT allowed so anyone can submit an application without a login.
- SELECT, UPDATE, DELETE restricted to `authenticated` only (admin management).

## Notes
1. No user authentication is required to submit; anon-key clients can INSERT.
2. Administrators with an authenticated session can review/manage applications.
3. Document URLs point to the `documents-adhesions` Supabase Storage bucket.
*/

CREATE TABLE IF NOT EXISTS adherents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nom text NOT NULL,
  prenom text NOT NULL,
  poste text NOT NULL,
  etablissement text NOT NULL,
  email text NOT NULL,
  telephone text NOT NULL,
  piece_identite_url text,
  justificatif_url text,
  statut text NOT NULL DEFAULT 'en_attente' CHECK (statut IN ('en_attente', 'approuve', 'rejete')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE adherents ENABLE ROW LEVEL SECURITY;

-- Anyone can submit a membership application (no login required)
DROP POLICY IF EXISTS "public_insert_adherents" ON adherents;
CREATE POLICY "public_insert_adherents" ON adherents FOR INSERT
TO anon, authenticated WITH CHECK (true);

-- Only authenticated admins can read applications
DROP POLICY IF EXISTS "auth_select_adherents" ON adherents;
CREATE POLICY "auth_select_adherents" ON adherents FOR SELECT
TO authenticated USING (true);

-- Only authenticated admins can update application status
DROP POLICY IF EXISTS "auth_update_adherents" ON adherents;
CREATE POLICY "auth_update_adherents" ON adherents FOR UPDATE
TO authenticated USING (true) WITH CHECK (true);

-- Only authenticated admins can delete applications
DROP POLICY IF EXISTS "auth_delete_adherents" ON adherents;
CREATE POLICY "auth_delete_adherents" ON adherents FOR DELETE
TO authenticated USING (true);
