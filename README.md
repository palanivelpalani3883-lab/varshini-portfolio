# Varshini M — AI & Web Developer Portfolio

A premium, responsive React and Vite portfolio.

## Run locally

```bash
npm install
npm run dev
```

Open the local address shown by Vite, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The deployable production files are generated in `dist/`.

## Add images

Replace these files without changing their filenames:

- `public/images/varshini-profile.jpg`
- `public/images/gramcare-ai.jpg`
- `public/images/vulnerability-protector.jpg`
- `public/images/placement-prediction.jpg`
- `public/images/certificate-1.jpg`
- `public/images/certificate-2.jpg`
- `public/images/certificate-3.jpg`

The website automatically shows a polished fallback design while an image is missing.

Certificate titles and issuing details are placeholders in `src/components/Certificates.jsx`.

## Replace the resume

Place the PDF at `public/resume/Varshini_Resume.pdf`.

## Phone number visibility

The phone number appears in `src/components/Contact.jsx`. Remove that contact card before public deployment if you do not want it published.

## Deploy

### Vercel

Import the GitHub repository, use `npm run build` as the build command, and `dist` as the output directory.

### Netlify

Import the GitHub repository, use `npm run build`, and set the publish directory to `dist`.
