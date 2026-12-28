# Project memory

## Product intent & audience

- Personal portfolio for Anshikha Maurya — Junior Backend Developer, MERN Stack Developer, beginner freelancer. Goal: attract freelance clients and apply for junior backend/MERN jobs.
- Vite + React multi-page site with real routes: Home, About, Projects (with per-project detail pages), Skills, Services, Resume, Contact.
- Content owner's real details: MCA (Bhagwan Mahavir College of Management), BCA (Udhna Citizen Commerce College), 6-month backend internship at Longsys/Longswitch (Jul 2025–Jan 2026); based in Surat, open to remote.
- Projects: StayBnB (GitHub: github.com/Anshikha-maurya/staybnb), BookMyStay, GitHub Clone (Backblaze B2 S3), Chess Game (chess.js, react-chessboard). LinkedIn: linkedin.com/in/anshikha-maurya-812805350.

## Brand personality & voice

- Friendly, professional, developer-focused — polished and premium, not a student template.
- First-person intro copy; welcoming tone (👋 greeting) while staying business-credible.

## Visual design & UX direction

- Clean white + soft lavender theme (per reference image): bg #FFFFFF, lavender #F7F4FF, purple accent #7546CC, light purple #E9DFFF, navy text #171B45, secondary #666B85; white cards with subtle lavender shadows.
- Two-column hero: greeting/title/intro + CTAs (View My Projects, Hire Me, Download Resume) left; friendly female developer illustration on laptop with lavender shapes and floating tech icons (JS, React, Node, MongoDB) right.
- Rounded cards, soft shadows/borders, smooth animations and hover effects, modern typography; avoid dark themes, heavy gradients, clutter.
- Skills as icon cards grouped (Frontend / Backend / Database / Tools / Additional) — no fake skill percentages. Services as icon cards with description + Contact Me button — no fake reviews or prices.
- Fully responsive, including mobile navigation; consistent design across all pages; footer with quick links, social icons (GitHub/LinkedIn/Email), © 2026.
- Homepage has compact previews (about, skills, featured projects, "Let's Work Together" banner) with View More links to real pages.

## Decisions, constraints & rationale

- Project screenshots are replaceable placeholders — no stock images as fake screenshots; demo/GitHub links, email address, and resume PDF destination are editable placeholders pending real values.
- Contact form structured (Name, Email, Project Type, Message) and kept integration-ready for a form service; no backend implemented yet.
- No fake data: skill percentages, client reviews, and prices intentionally omitted.
- Icon system uses lucide-react (floating tech marks aligned to icon language); JSX + Tailwind, `@/` path alias per `.bolt/prompt`.
- Resume page is a full online resume (summary, education, internship timeline, skills, project experience, social links) with Download Resume PDF button.
- Build passes TypeScript and production checks.

## Open questions & assumptions

- Real deployment URLs, remaining GitHub links (BookMyStay, GitHub Clone, Chess), email address, and resume PDF not yet provided — placeholders must be replaced by the owner.
- Actual project screenshots pending upload.
- Contact form service (e.g., Formspree or similar) not chosen yet.
- Assumed React Router for separate pages; backend work for Hire Me / contact submission is out of scope until a service is picked.