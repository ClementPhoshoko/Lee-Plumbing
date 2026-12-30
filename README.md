# Lee Plumbing Website

A multi-page website for Lee Plumbing, built with React, Vite, and JavaScript. The site will present the company’s services and business information across clear, focused pages. The design direction is modern, bright, and professional, with restrained use of visual decoration.

## Run the app

```bash
npm install
npm run dev
```

Vite prints a local URL in the terminal. Open it to see the shared header and footer shell. Use `npm run build` to create a production build and `npm run preview` to preview it locally.

## Contact form email delivery

The contact form sends submissions through the Vercel serverless function at `/api/contact`, which calls the Resend API. The email uses a responsive, table-based HTML template with the Lee Plumbing logo; the matching plain-text version is included for clients that prefer it. The Resend API key stays on the server and is never exposed through a `VITE_` variable.

1. Add and verify `leeplumbing.co.za` in Resend. Add the DNS records Resend requests. Keep HostAfrica's existing MX records; if Resend requests an SPF value at a hostname that already has SPF, merge the mechanisms into the existing SPF record instead of publishing a second SPF record.
2. Create a Resend API key with **Sending access**, restricted to the verified Lee Plumbing domain.
3. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL`. Keep `.env.local` private; it is ignored by Git.
4. Add the same variables in Vercel under **Project Settings → Environment Variables** for the environments you deploy. Redeploy after saving them.
5. Run `npm run dev` for the site and local `/api/contact` route together on one Vite server. Its development-only middleware reuses the Vercel handler and reads the Resend variables from `.env` or `.env.local` on the server. Use `npx vercel dev` when you want to check behavior in Vercel's local runtime.

Use a sender address on the verified domain, such as `Lee Plumbing <info@leeplumbing.co.za>`, and keep the recipient as `info@leeplumbing.co.za`. The form uses the submitter address as `Reply-To` so the team can reply directly.

## Project structure

```text
public/                     Static files served as-is
src/
├── assets/                 Imported images, logos, and other assets
├── components/
│   ├── layout/              Shared site shell: header, footer, navigation
│   └── ui/                  Reusable interface elements
├── data/                    Structured content: contact.js, navigation.js, sectors.js, services.js
├── hooks/                   Shared React hooks
├── pages/                   One page component per route
├── services/                API and external service integrations
├── styles/
│   └── tokens.css           Global design tokens and base styles
└── utils/                   Small shared helper functions
docs/
├── design-principles.md       Site-wide design, usability, accessibility, and quality standard
├── responsiveness.md          Responsive layout and motion rules
└── website-brief.md           Company facts, content brief, and planning reference
```

## Page plan

Build this as a multi-page site with separate routes and page components:

- Home
- About Us
- Services overview
- Individual service pages or sections for the six service areas
- Sectors / Who We Serve
- Compliance & Registration
- Contact Us

A Projects page can be added after approved, verified project information and images are available. Shared navigation and layout belong in `src/components/layout`; route-level content belongs in `src/pages`.

The shared header has an upper contact strip and a lower navigation row. The lower row stays visible while scrolling. Its Services menu uses the six service areas in the brief, with a mobile accordion at smaller widths. The Home page has a dark hero and light service, sector, approach, and contact sections. The Services section links to `/album`, a responsive image gallery with a full-size viewer and previous/next controls. The other planned pages will be added as their page components are built.

## Design direction

- Follow `docs/design-principles.md` for the site-wide design and quality standard, and `docs/responsiveness.md` for responsive behavior.
- Use a clean, modern, bright corporate and modern-industrial look.
- Favor white and soft neutral surfaces, clear typography, generous spacing, and restrained blue accents.
- Keep the layout professional and purposeful. Avoid generic card grids, decorative borders, glows, glass effects, excessive gradients, and ornamental animation.
- Use borders and shadows only when they clarify grouping or interaction. Let alignment, spacing, and hierarchy do most of the visual work.
- Use authentic company photography when available and approved. Clearly treat stock images as illustrative; never imply they show Lee Plumbing’s own staff, work, clients, or equipment.
- Make all pages responsive, accessible, and usable on mobile.
- Treat `src/styles/tokens.css` as the shared starting point for colors, typography, spacing, and base styles. Import it once from the app’s global stylesheet or entry point when that is created.

## Working from the company brief

`docs/website-brief.md` is the reference for company facts, proposed site content, and publication checks. Keep the trading name Lee Plumbing distinct from the legal entity Netshivhazwaulu EO Holdings (Pty) Ltd. Do not invent business capabilities, credentials, project history, testimonials, availability, or contact details. Confirm time-sensitive registrations and any missing business details before publication, and get owner approval for final copy and compliance claims.

The brief contains both source-derived company information and recommendations for the website. Recommendations such as page structure and draft copy are planning guidance; they are not additional verified company facts. Verify details identified as needing confirmation before displaying them as current or confirmed.

## Build sequence

1. Set up the Vite React JavaScript app and global stylesheet; load the design tokens once.
2. Define routes and the shared site layout, including responsive navigation and footer.
3. Build the pages from the page plan using verified content from the company brief.
4. Add approved imagery, contact actions, and any enquiry form after its handling and privacy details are confirmed.
5. Review page content, responsive layouts, accessibility, and publication-sensitive claims before launch.
