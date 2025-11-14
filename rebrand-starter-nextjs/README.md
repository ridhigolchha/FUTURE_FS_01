# Rebrand Starter (Next.js + Tailwind) — Task 3

This starter demonstrates the requested features:
- Modernized UI & UX using Next.js + Tailwind CSS
- AI-generated branding assets (logo.svg + sample images)
- SEO-friendly meta tags and responsive layout
- CMS-ready structure; includes a mock API route (pages/api/mock-order.js)
- Notes for connecting to Strapi or Firebase included below

## Run locally
1. `npm install`
2. `npm run dev`
3. Open http://localhost:3000

## How this matches the task
- **Modernized UI & UX**: Clean layout, hero section, cards, responsive grid.
- **AI-generated branding elements**: `public/assets/logo.svg` is included as an example. Replace with your AI-generated logos/colors/images.
- **SEO & mobile optimization**: meta tags in head, responsive images and layout.
- **CMS / Backend**: Use the included `pages/api/mock-order.js` as a demo. For real data:
  - **Strapi**: Install Strapi, create a `BrandAssets` and `Pages` content type, then fetch from Strapi in `getStaticProps` or client-side.
  - **Firebase**: Use Firestore to store content and Firebase Hosting to deploy.

## Next steps I can add for you
- Connect to Strapi and fetch real content for pages
- Add Firebase Auth + Firestore for order saving and user login
- Provide CI/CD config for deployment to Vercel / Netlify