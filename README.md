# Forge Fitness Club — Gym & Fitness Studio Website

A complete, production-ready website for a fictional premium strength and performance gym in Mumbai, built with React 18, Vite, Tailwind CSS, Framer Motion, React Router and Lucide icons.

## Tech Stack

- **React 18** + **Vite** — fast dev/build tooling
- **Tailwind CSS** — utility-first styling with a custom ember (orange-red) / charcoal athletic theme
- **Framer Motion** — scroll, fade, slide, scale and hover animations throughout
- **React Router v6** — client-side routing with page transitions
- **Lucide React** — icon set

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Project Structure

```
src/
  assets/          # static assets
  components/      # reusable UI components (Navbar, Footer, ProgramCard, TrainerCard, MembershipCard, etc.)
  data/            # static content: programs, membership plans, trainers, testimonials, awards, gallery
  hooks/           # custom hooks (scroll position, animated count-up)
  pages/           # route-level pages (Home, Programs, About, Membership, Gallery, Contact, 404)
  App.jsx          # route definitions & layout shell
  main.jsx         # app entry point
  index.css        # Tailwind directives + design system utility classes
```

## Pages

| Route         | Description                                                          |
|---------------|------------------------------------------------------------------------|
| `/`           | Home — hero, stats, featured programs, founder spotlight, trainers, awards, testimonials, Instagram, newsletter |
| `/programs`   | Full program menu with search bar and category filters, priced in ₹    |
| `/about`      | Gym story, philosophy, founder, trainer team, facility gallery, timeline, awards |
| `/membership` | Three-tier membership pricing plans plus a validated free-trial booking form |
| `/gallery`    | Filterable image gallery with lightbox                                 |
| `/contact`    | Gym info, hours, map placeholder, WhatsApp button, contact form        |
| `*`           | Custom 404 page                                                        |

## Notes

- All imagery is sourced from royalty-free Unsplash URLs — swap these for your own photography before going live.
- Prices are shown in Indian Rupees (₹) using `en-IN` locale formatting.
- Forms (Membership trial booking, Contact, Newsletter) are fully validated client-side and simulate submission with a success state; wire them up to a backend or a service like EmailJS/Formspree for production use.
- The WhatsApp button and contact details use a placeholder `+91` number and Mumbai address — update with your real gym details.
- Cult.fit and Fitternity links throughout the site are placeholders — replace with your gym's actual class-booking listing URLs.
- Update the map section in `Contact.jsx` with a real embedded map once you have an API key or embed URL.
- SEO meta tags (title, description, Open Graph, Twitter card) are set in `index.html`.
