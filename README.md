# Priyanshi Soni — Portfolio

A modern, dark-themed portfolio website positioning Priyanshi Soni as a high-potential post-graduate AI/ML researcher.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **Tailwind CSS 3**
- **TypeScript**
- **Lucide React** (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/           # Next.js app router (layout, page, globals)
├── components/    # Modular UI sections
└── data/          # Portfolio content (easy to update)
```

## Customization

Edit `src/data/portfolio.ts` to update content, links, publications, and experience details.

Update social links in the `profile.links` object with actual GitHub, LinkedIn, and Google Scholar URLs.

Place a resume PDF in `public/resume.pdf` and set `profile.links.resume` to `/resume.pdf`.

## Deploy

Deploy to [Vercel](https://vercel.com), [Netlify](https://netlify.com), or any static hosting platform that supports Next.js.
