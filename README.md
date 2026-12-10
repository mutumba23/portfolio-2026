# Philip Nilsson — Portfolio

Personal portfolio website built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Showcasing 19+ years in enterprise IT operations alongside hands-on work in Windows 11/Intune migrations, PowerShell & Python automation, AI workflows, and full-stack web development.

**Live site:** [philip-nilsson.vercel.app](https://philip-nilsson.vercel.app)

---

## Tech Stack

| Layer                    | Technologies                                                                           |
| :----------------------- | :------------------------------------------------------------------------------------- |
| **Framework**            | Next.js (App Router), React, TypeScript                                                |
| **Styling & Motion**     | Tailwind CSS, Framer Motion, Lucide Icons                                              |
| **Forms & Integrations** | Formspree (`@formspree/react`)                                                         |
| **SEO & Metadata**       | Dynamic `sitemap.ts`, `robots.ts`, Open Graph image generation (`opengraph-image.tsx`) |
| **Deployment**           | Vercel (auto-deployed from `main`)                                                     |

---

## Key Features

- **Full-Viewport Hero & Scrollytelling Layout:** Responsive layout with a sticky navigation bar, live scroll-progress indicator, and vertical section flow (`Hero` → `Projects` → `Skills` → `About Me` → `Career Journey` → `Certifications` → `Contact`).
- **Interactive Project Showcase:** Case studies covering enterprise automation tools, Windows 11/Intune migration pipelines, and full-stack web applications with detailed modal previews.
- **Dark-First Theme with Toggle:** Engineered around a dark forest-slate palette (`#0B1114`) with pine green (`#2D5A43`) and amber (`#E59A3C`) accents, plus an optional light mode toggle.
- **Direct Contact & CV Download:** Integrated Formspree contact form paired with one-click email copy and direct PDF resume download.
- **Built-in SEO & Social Previews:** App Router metadata configuration, dynamic XML sitemap, robots rules, and auto-generated `1200×630` Open Graph preview cards.

---

## Project Structure

```text
portfolio-2026/
├── public/                     # Static assets (profile photo, project visuals, CV PDF, verification file)
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, fonts, theme setup, and SEO/Open Graph metadata
│   │   ├── page.tsx            # Main single-page composition
│   │   ├── opengraph-image.tsx # Dynamic 1200x630 social preview card generator
│   │   ├── robots.ts           # Dynamic robots.txt route
│   │   └── sitemap.ts          # Dynamic sitemap.xml route
│   ├── components/             # Section & UI components (Header, Hero, Projects, Skills, About, Timeline, Certificates, Contact)
│   └── data/
│       └── portfolioData.ts    # Structured content for projects, skills, timeline, and certifications
├── package.json
└── tailwind.config.ts
```

---

## Local Development

1. **Clone the repository**

   ```bash
   git clone [https://github.com/mutumba23/portfolio-2026.git](https://github.com/mutumba23/portfolio-2026.git)
   cd portfolio-2026
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Create a production build**
   ```bash
   npm run build
   npm start
   ```

---

## Deployment

The project is connected to **Vercel**. Any push to the `main` branch triggers an automatic production build and deployment to [philip-nilsson.vercel.app](https://philip-nilsson.vercel.app).

---

## Contact

- **Website:** [philip-nilsson.vercel.app](https://philip-nilsson.vercel.app)
- **Email:** [philip.nilsson23@gmail.com](mailto:philip.nilsson23@gmail.com)
- **GitHub:** [@mutumba23](https://github.com/mutumba23)
