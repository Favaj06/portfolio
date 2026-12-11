# Mohamed Al Favaj M: Portfolio

Personal portfolio of **Mohamed Al Favaj M**, Full Stack Developer and AI & Data Science engineer from Dindigul, India.

**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion

## Features
- Dark, glassmorphism design that is fully responsive from 360 px phones to wide desktops
- Animations: staggered hero entrance, typewriter roles, cursor spotlight, scroll-progress bar, scroll-reveal sections, counting stats, scroll-linked experience timeline, 3D-tilt project cards, infinite skills marquee, animated nav pill and mobile menu
- Respects the visitor's **reduced-motion** setting
- Sections: Hero · About · Services · Experience · Projects · Skills · Recognition (hackathons, education, certifications) · Contact
- Contact form that delivers enquiries straight to my inbox through [Web3Forms](https://web3forms.com), with validation, a sending state, success and error screens, and a honeypot spam trap. No backend needed. Without a key it falls back to opening the visitor's email app. WhatsApp, phone, LinkedIn and GitHub links are included.
- One-click resume download
- **All content lives in one file:** [`src/data/portfolio.ts`](src/data/portfolio.ts)

## Run locally
```bash
npm install
npm run dev        # http://localhost:5174
```

## Build
```bash
npm run build      # type-checks, then outputs static files to dist/
npm run preview    # serve the production build locally
```

## Update content
Edit `src/data/portfolio.ts`: profile, about, services, experience, projects, skills, achievements, education and certifications.
To change the resume, replace `public/Mohamed_Al_Favaj_Resume.pdf` (keep the same file name).
To receive contact-form messages by email, create a free access key at web3forms.com and paste it into `contactForm.web3formsKey`.
To link a project's code, add `github: 'https://github.com/Favaj06/<repo>'` to that project.

## Deploy (free)
**Vercel** (recommended): import the GitHub repo at vercel.com/new. The framework preset is detected as *Vite*; click **Deploy**.

**Netlify:** build command `npm run build`, publish directory `dist`.

**GitHub Pages:** the build uses relative asset paths (`base: './'`), so the contents of `dist/` work from `https://<user>.github.io/<repo>/`.
