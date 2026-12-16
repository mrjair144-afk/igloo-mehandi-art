# Igloo Mehandi Art

Website for Mehndi artist Prassana. React, Vite, Tailwind CSS v4, React Router, Lucide, Firebase, Vercel.

## 1. Install and run
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev               # http://localhost:5173
    npm run build             # production build into dist/
    npm run preview

## WhatsApp number
Change `WHATSAPP_NUMBER` in `src/utils/business.js`.

## 2. Environment variables (.env)
A starting `.env` is included. If it is missing: `cp .env.example .env` (Windows: `copy .env.example .env`).
Restart `npm run dev` after editing. Never put private keys here: every VITE_ value is public.

| Variable | Purpose |
|---|---|
| VITE_PHONE_NUMBER | Optional number to display on the Contact page |
| VITE_EMAIL | Optional email |
| VITE_INSTAGRAM_URL | Blank uses https://www.instagram.com/igloo_mehandi_art/ |
| VITE_SITE_URL | Live address, for link previews |
| VITE_FIREBASE_* | Six values from the Firebase web app config |

## 3. Firebase (needed for photo uploads and reviews)
1. Create a project at console.firebase.google.com.
2. Upgrade it to the Blaze (pay as you go) plan. Cloud Storage requires it. Set a budget alert.
3. Project settings > Your apps > add a Web app. Copy its values into `.env`.
4. Build > Authentication > enable Email/Password. Under Users, add the owner's account.
5. Build > Firestore Database > Create database (production mode).
6. In Firestore add collection `admins`, document ID = the owner's User UID, any field (e.g. role: "admin").
7. Build > Storage > Get started.
8. Publish the rules. Either paste `firestore.rules` and `storage.rules` into each Rules tab, or:

       npm install -g firebase-tools
       firebase login
       firebase deploy --only firestore:rules,storage --project YOUR_PROJECT_ID

   Storage rules check the `admins` collection, so accept the permission prompt that links the two services.
9. Restart the site and sign in at `/admin/login`.

## 4. Using the dashboard
- Gallery: choose photos (several at once), set category and caption, then Upload.
  Photos are saved up to 2400px with an 800px thumbnail; location data in the file is removed.
- "Featured" moves a photo first; it appears at the top of the home page.
- Reviews: add, edit and delete. Publish only real feedback the customer agreed to share.

## 5. Deploy to Vercel
1. Push to GitHub (`.env` is ignored by git).
2. Vercel > Add New > Project > import the repository (preset: Vite).
3. Add every variable from `.env` under Settings > Environment Variables, then deploy.
4. Firebase > Authentication > Settings > Authorized domains: add the Vercel domain.

## Editing content
- Prices: `src/utils/pricing.js` (empty shows "Contact for Price")
- Services: `src/utils/content.js`
- Business details: `src/utils/business.js`
- Page titles and descriptions: `src/utils/seo.js`
- Colours and fonts: `src/styles/index.css`
