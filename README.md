# Kavya S — Portfolio

Premium modern responsive portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Customize

- **Content**: Edit `src/data/portfolio.js`
- **Resume**: Replace `public/Kavya_S resume.pdf` with your updated resume PDF
- **Styling**: Global styles in `src/index.css`

## Contact form (EmailJS)

Credentials live in `.env` (see `.env.example`):

```bash
VITE_EMAILJS_SERVICE_ID=service_j6dqu89
VITE_EMAILJS_TEMPLATE_ID=template_v75w856
VITE_EMAILJS_PUBLIC_KEY=your_full_public_key
```

In your [EmailJS template](https://dashboard.emailjs.com), use variables: `{{from_name}}`, `{{from_email}}`, `{{message}}` (or `{{name}}`, `{{email}}`, `{{message}}`).

Set the template **To Email** to `skavyasenthil2002@gmail.com`. Restart `npm start` after changing `.env`.

## Project Structure

```
src/
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── sections/     # Page sections
│   └── ui/           # Reusable UI components
├── data/
│   └── portfolio.js  # All portfolio content
├── App.jsx
└── main.jsx
```

## Deploy

### Netlify / similar

| Setting | Value |
|--------|--------|
| Build command | `npm run build` |
| Publish directory | `dist` |

This repo includes `netlify.toml` with these settings preconfigured.

### Vercel

Connect the repo — `vercel.json` sets the same build output automatically.

### Environment variables (production)

Add these in your hosting dashboard so the contact form works:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`
