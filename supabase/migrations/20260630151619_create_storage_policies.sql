/*
# Storage policies for documents-adhesions bucket

## Purpose
Allows anyone (anon) to upload documents to the documents-adhesions bucket.
Only authenticated users (admins) can read or manage uploaded files.

## Security
- INSERT (upload): open to anon + authenticated so applicants can upload without logging in.
- SELECT (read): restricted to authenticated only for admin privacy.
*/

-- Allow anyone to upload documents
DROP POLICY IF EXISTS "public_upload_documents" ON storage.objects;
CREATE POLICY "public_upload_documents" ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'documents-adhesions');

-- Only authenticated admins can view documents
DROP POLICY IF EXISTS "auth_read_documents" ON storage.objects;
CREATE POLICY "auth_read_documents" ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'documents-adhesions');

-- Only authenticated admins can delete documents
DROP POLICY IF EXISTS "auth_delete_documents" ON storage.objects;
CREATE POLICY "auth_delete_documents" ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'documents-adhesions');
