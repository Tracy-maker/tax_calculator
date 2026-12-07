# Koko Tax Hub
## Boundaries
- Vue components and pages: presentation and accessible interaction.
- Domain modules: deterministic tax rules, validation and year-specific data; no UI or network dependencies.
- API routes: server-side request validation, feedback delivery and quiz submissions.
- Server services: database and mail adapters; credentials remain server-side.
- Database: anonymous quiz scores and opt-in feedback only; never salary, TFN or visa data.
- Locales: English, Simplified Chinese, Hindi, Vietnamese, Arabic (RTL).
## Release gates
Verify ATO rules by financial year, residency and employment scenario. Do not infer tax residency from visa. Unsupported cases must be clearly marked. Test calculations, input validation, keyboard navigation, reduced motion, translations, API failure and privacy. No fabricated leaderboard or A/B metrics. Keep production unchanged until review and CI pass.
## Journey
Welcome → Employment → Income → Tax & benefits → Deductions → Results. Koko moves only after valid input. Support back navigation and reduced motion.
## Pending integrations
Supabase, mail and AI require verified configuration and free-tier review. No secrets in client code.
