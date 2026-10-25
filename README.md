# Arpan Mondal — Portfolio

A cinematic, scroll-driven personal portfolio. It has a loader intro, a pinned About section, a horizontal-scrolling journey, a 3D project carousel, a research timeline and a working contact form.

**Live site:** https://your-site.vercel.app

## Highlights

- **Intro loader** with a hand-drawn wavy outline and a name reveal
- **Smooth scrolling** across the whole page, in sync with the animations
- **About** section that opens from a glass card, with a tinted photo background
- **Experience** journey that scrolls sideways while the page is pinned
- **3D projects carousel** built with Three.js: curved cards, drag and scroll controls, and a lighter fallback for slow phones
- **Research** timeline with detail popups and links to seminar and thesis slides
- **Contact form** that sends messages straight to my inbox with Resend, with brand-coloured social buttons
- **SEO ready**: page title, description, share image for link previews and favicon, all generated from code
- Responsive from phones to wide desktop screens

## Technologies Used

| Category | Technology | What it is used for |
|---|---|---|
| Framework | Next.js 16 (App Router) | Pages, routing, API route, metadata and image generation |
| Language | TypeScript | Type-safe components and API code |
| UI library | React | Components and state |
| Styling | Tailwind CSS v4 | Layout, colours, responsive design |
| Animation | GSAP, ScrollTrigger and `@gsap/react` | Scroll animations, pinning, timelines |
| Smooth scroll | Lenis | Smooth, inertial page scrolling |
| 3D graphics | Three.js | Curved 3D projects carousel |
| Email | Resend | Delivers contact form messages to my inbox |
| Fonts | Outfit and Inter (`next/font`) | Headings and body text |
| Social image and icons | `next/og` | Share image and favicon generated from code |
| Deployment | Vercel | Hosting and automatic deploys |

## Getting Started

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Environment variables

Create a `.env.local` file in the project root:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_TO=you@example.com
```

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | Yes | API key from your Resend dashboard |
| `CONTACT_TO` | Yes | The inbox that receives contact form messages |
| `CONTACT_FROM` | No | Verified sender, for example `Portfolio <hello@yourdomain.com>`. Defaults to Resend's test sender |

Without a verified domain, Resend's test sender only delivers to the email address your Resend account was created with.

### Build for production

```bash
npm run build
npm start
```

## Customising

- **Projects:** edit the `projects` array in `components/Projects.tsx` and add screenshots to `public/projects/`
- **Research:** edit the `research` array in `components/Research.tsx`, including the slide links
- **Experience:** edit the `journey` array in `components/Experience.tsx`
- **Links:** set the GitHub and resume links at the top of `components/Hero.tsx`, and the social links in `components/Contact.tsx`

## Deployment

The site is deployed on Vercel. Import the repository, add the environment variables above, and deploy. Every push to `main` redeploys automatically.

## Contact

Arpan Mondal, M.Tech CSE, IIIT Guwahati

- LinkedIn: https://www.linkedin.com/in/arpan-mondal03/
- GitHub: https://github.com/arpan-1010