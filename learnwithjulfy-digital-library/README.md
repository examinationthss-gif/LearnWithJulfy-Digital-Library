# LearnWithJulfy Digital Library — Admin Edition

Luxury navy-and-antique-gold monthly publication library with a private HTML publication manager.

## What changed
- Private `/admin` dashboard with email/password login.
- Upload `.html` publications (4 MB maximum; server uploads are subject to Vercel Function request limits), save as draft or publish.
- Publish, unpublish, archive and restore publications. Archive is a reversible soft-delete.
- Publication metadata is stored in Vercel Blob; HTML files are served from Vercel Blob's separate storage origin.
- Public homepage lists published issues only. Draft and archived items are not listed in the public catalogue. Blob URLs are public to anyone who obtains the exact URL, so do not upload confidential material.
- The previous static Volume 02 HTML has intentionally been removed from the public folder so the corrected edition can be uploaded later as a draft.

## Vercel setup
1. In the Vercel project, create a Blob store from Storage → Create Database → Blob.
2. Connect the Blob store to this project and add `BLOB_READ_WRITE_TOKEN` to the Production, Preview and Development environments as needed.
3. Add `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` in Project Settings → Environment Variables. Use a long unique password and a random session secret of at least 32 characters. Never put secrets in source files or commit them.
4. Redeploy after setting the variables.
5. Open `/admin/login` and sign in.

## Monthly publication workflow
1. Sign in at `/admin/login`.
2. Upload the final interactive HTML file and enter volume, title, subtitle, date and chapter count.
3. Keep status as Draft while checking the Preview HTML link.
4. Choose Publish only after the corrected file is approved.
5. For a correction, upload the corrected HTML under the same volume/date; it replaces that publication's catalogue entry and stores a new Blob file.
6. Archive hides an issue from the public catalogue. Restore returns it to Draft. Use Delete permanently on an archived item to remove its HTML blob and catalogue record.

## Local development
```bash
npm install
npm run dev
```
Create `.env.local` from `.env.example` and add real credentials/tokens.

## Security notes
- Admin routes require a signed, HTTP-only, secure-in-production session cookie.
- Set the admin credentials only as Vercel environment variables.
- HTML is hosted on Vercel Blob's separate origin, not served as same-origin admin content.
- This starter uses a single-admin credential pair. Do not share the credentials.
