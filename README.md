# SomiReddy Chandra Shekhar Reddy — Portfolio

A responsive developer portfolio built with React, Vite, Three.js, React Three Fiber, Drei, Tailwind CSS, Framer Motion, and GSAP. The 3D scenes are made from code (there are no external models to fetch), load only when their sections render, and switch to a lightweight illustration on devices without WebGL or with limited graphics resources.

## Requirements

- Node.js 20.19+ (or 22+)
- npm

## Local development

```sh
npm install
npm run dev
```

Vite serves the portfolio at the local URL it prints. The contact form posts to `/api/contact`; Vercel supplies this serverless endpoint in production. For a local contact-form delivery test, run the app with Vercel CLI (`npx vercel dev`) after setting the environment variables below.

## Contact email configuration

Copy `.env.example` to `.env` and configure these **server-side** values:

```dotenv
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=chandrareddy9545@gmail.com
CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
```

Use a sender address/domain verified in your Resend account for production. Never prefix these variables with `VITE_`: they are read only by the Vercel function and must not be shipped to the browser. Without configuration the form displays an explicit error and the page provides the email address as an alternative; it never reports an undelivered message as sent.

## Checks and production build

```sh
npm run lint
npm test
npm run build
npm run preview
```

The output is written to `dist/`.

## Deploy to Vercel

1. Import this folder as a Vercel project. Vercel detects Vite; use `npm run build` and `dist` as the output directory.
2. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and a verified `CONTACT_FROM_EMAIL` in the Vercel project's server-side environment variables.
3. Deploy. The `api/contact.js` function handles form submissions; `vercel.json` serves the SPA and API route.

## Deploy to GitHub Pages

Push to `main` to run the GitHub Actions workflow. It runs lint, tests, and the production build, then publishes `dist` to GitHub Pages at `https://192372163.github.io/portfolio/`. The workflow sets Vite's base path for this project repository; local development and Vercel builds continue to use `/`.

GitHub Pages only hosts static files and cannot run `api/contact.js`. The validated contact form will show an error rather than claim a message was delivered; visitors can use the email link beside the form. Deploy to Vercel with the server-side email settings above to enable form delivery.

The resume is served as `public/resume.pdf`. Replace it only with the current, approved PDF. The supplied portrait at `public/chandra-portrait.png` provides the face texture for a stylized, full-body 3D character that animates into the chair; the lightweight fallback also uses the portrait. The character's full introduction can be started with its speech button where browser speech synthesis is available. Its modeled body is an artistic approximation, since the supplied image is a head-and-torso portrait. Replace the portrait asset to update the character's face. No credentials are needed for the portfolio or its procedural Three.js scenes.

## Portfolio facts and links

- Project descriptions reflect the supplied resume and the public [Cloud Storage System repository](https://github.com/192372163/cloud-storage-system). Its README documents Firebase Authentication, Firestore metadata, Cloudinary file storage, AES-256-GCM uploads, and sharing features.
- The Adaptive BI showcase uses only the project details in the supplied resume. No repository or public deployment URL was supplied, so none is linked.
- The resume listed GitHub and LinkedIn without profile URLs. The portfolio links to the supplied Cloud Storage System repository; it does not guess a LinkedIn URL.
