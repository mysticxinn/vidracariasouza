# Project memory

## Product intent & audience

- Vidraçaria Souza: institutional + commercial site (vite-react), primary goal is conversion into real sales leads.
- Core module: intelligent quote-request form integrated with WhatsApp — capture enough context that the team understands the project before first reply.
- Audience: residential/commercial glass-service clients, heavy mobile usage expected.
- 10-section landing structure: hero, trust/differentials, services, portfolio, quote form (highlighted section, not footer-hidden), how-it-works, testimonials, FAQ, final CTA, footer.

## Brand personality & voice

- Sophisticated, professional, high-end look; persuasive copy without invented claims (no fake certifications, experience years, counts, testimonials, phone numbers).
- Form copy fixed: title "Solicite seu orçamento personalizado." with defined subtitle; privacy note under submit button.
- Pre-filled WhatsApp message template defined (client data + project info + origin line); no empty fields may appear in generated message.

## Visual design & UX direction

- Blue palette derived from company branding; premium asymmetric gallery with zoom/lightbox/filters; 5 real photos available (glass door, store with mirrors, two premium shower enclosures).
- Quote form: elegant fields, discreet borders, rounded corners, minimalist lucide icons, well-placed labels, fill feedback, validation, prominent submit button ("ENVIAR SOLICITAÇÃO PELO WHATSAPP"), excellent mobile UX — must not look generic or bolted-on.
- Form fields: name, WhatsApp phone, city/neighborhood (required); service select (only services identifiable from photos/Instagram, plus "Outro serviço"); installation location (residência/apartamento/comércio/empresa/outro); free-text project description; optional photo/references attachment (listed in message, sent manually in WhatsApp); timeline select (imediato/15d/30d/pesquisando).
- Photo attachments: file references are listed in the WhatsApp message; actual files must be sent manually by the client in WhatsApp.
- Conversion funnel: CTAs distributed throughout (header, first fold, service cards, gallery, post-differentials, pre-footer) — all lead to the form section, not directly to a contextless WhatsApp chat.
- Service-card CTAs pre-select the corresponding service in the form (e.g. clicking "Box para banheiro" opens form with that service chosen).
- Floating WhatsApp button retained for direct contact (with initial pre-defined message); form is the main structured capture path.
- Post-submit UX: visual feedback that WhatsApp will open, form data preserved if user returns, no false confirmation of receipt.

## Decisions, constraints & rationale

- Tech: React + TypeScript + Tailwind CSS + Framer Motion + lucide-react; `@/` path alias per `.bolt/prompt`.
- WhatsApp integration: validated form data → structured commercial message → URL-encoded `https://wa.me/NUMERO_COMERCIAL?text=...`. Phone number lives in a single centralized config variable; never hardcoded/invented. Client must still press send inside WhatsApp.
- No placeholder text, no non-functional buttons; strict "do not invent commercial info" rule.
- SEO: semantic structure, meta/OG tags, local business schema only with confirmed data.
- Lint, typing, and build passing as of the form implementation.

## Open questions & assumptions

- Official commercial WhatsApp number still pending — form generates the message but the recipient is not configured yet.
- Instagram handle, address, and business info pending.
- Real testimonials not yet supplied; testimonial section scaffolded for future insertion.
- Full service list to be confirmed against Instagram/photos before finalizing the service select options.