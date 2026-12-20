# LearnWithJulfy Digital Library

Luxury-style monthly publication archive built with Next.js 15 and designed for GitHub + Vercel deployment.

## Included
- Responsive luxury navy-and-gold library landing page
- First archived issue: LearnWithJulfy Volume 02
- Original interactive HTML preserved without rewriting
- Permanent issue URL: `/issues/2027-01/`
- JSON-based publication catalogue for future monthly additions
- SEO metadata and Open Graph basics

## Requirements
- Node.js 20.9 or newer
- Git and a GitHub account
- Vercel account

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm run start
```

## Deploy to GitHub
1. Create a new empty GitHub repository named `learnwithjulfy-digital-library`.
2. Extract this project ZIP.
3. In the project directory, run:
   ```bash
   git init
   git add .
   git commit -m "Initial LearnWithJulfy Digital Library"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/learnwithjulfy-digital-library.git
   git push -u origin main
   ```
4. Replace `YOUR-USERNAME` with your GitHub username.

## Deploy to Vercel
1. Sign in to Vercel using GitHub.
2. Select **Add New → Project**.
3. Import `learnwithjulfy-digital-library`.
4. Framework preset: Next.js (auto-detected).
5. Keep the default build settings and click **Deploy**.
6. Vercel assigns a `.vercel.app` subdomain automatically.

## Add a future monthly volume
1. Create a folder under `public/issues/`, e.g. `public/issues/2027-02/`.
2. Put that month's final interactive HTML file in the folder as `index.html`.
3. Add a new entry at the top of `src/data/publications.json`:
   ```json
   {
     "id": "vol-03-2027-02",
     "slug": "2027-02",
     "volume": "03",
     "title": "Your next issue title",
     "subtitle": "Your subtitle",
     "description": "A short description of the issue.",
     "publicationDate": "2027-02-01",
     "displayDate": "১ ফেব্ৰুৱাৰী ২০২৭",
     "language": "বাংলা",
     "format": "Interactive HTML",
     "access": "Free for Dawah",
     "chapters": 10,
     "readerUrl": "/issues/2027-02/"
   }
   ```
4. Commit and push. Vercel automatically deploys the new issue.

## Important publishing notes
- The first issue is stored at `public/issues/2027-01/index.html`.
- The issue's own internal links and interactive features are retained as supplied.
- This starter uses static JSON data and does not require a database or admin login.
- The library's cover is a CSS-designed catalogue representation; the original issue HTML remains the authoritative reading edition.
- Before public launch, check the issue on desktop and mobile, especially any external media or embedded content.
