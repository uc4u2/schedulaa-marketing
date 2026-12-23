# Coordinated marketing implementation checklist

Baseline: `9b0b9b26fd3b477d8f072242bb16bf6a1dfe1c67` on `feature/marketing-ai-repositioning`. Production rollback tag: `marketing-before-ai-repositioning-20261223`.

This checklist tracks the approved audit against actual implementation and verification, not an assertion of release readiness.

| Workstream | Status | Evidence / outstanding work |
| --- | --- | --- |
| Homepage Premium and five-scene playback | Implemented; browser recheck pending | Existing playback retained; `ProductShowcase.tsx` shortens Website Builder title. |
| AI Assistant presentation and paid-plan release boundary | Implemented; provider test pending | `src/app/ai-assistant/`; paid-plan copy requires `MARKETING_AI_ENTITLEMENT_RELEASED=true` after separate Phase 1 deployment and verification. Default is neutral. |
| Editorial carousel and publication dates | Implemented; broader content review pending | `EditorialGuides.tsx`, `EditorialCarousel.tsx`, `editorialDate.ts`; original publication dates retained. |
| Connected customer journey | Implemented; accessibility review pending | `CustomerJourney.tsx`, immediately following integrations. |
| Client 360 native visual | Implemented; motion and responsive review pending | `Client360Visual.tsx`; original Muse files retained externally. Metrics explicitly concern appointment payments. |
| Product pages | Partially implemented | Shared scene on Website Builder, Booking, Workforce, Finance and Invoices; native Commerce and Client 360 visuals. Review remaining audited industry, integration, payroll and mobile recommendations individually. |
| Product menu and footer | Implemented; keyboard/mobile review pending | `Navbar.tsx`, `navbar-data.ts`, `footer-data.ts`; existing dashboard destinations preserved. |
| Pricing | Implemented with release boundary | `src/app/pricing/page.tsx`; subscription prices, checkout parameters and schema unchanged. |
| SEO, links and locale proxy | Partially implemented | Social image paths, Client 360 export anchor, legacy staffing redirect, automation checklist and staging noindex. Full route/fragment and locale regression pending. |
| Audit route inventory, MCP backlog and rollback manifest | Partially complete | Route authority `src/lib/seo/routeRegistry.ts`; product boundaries `docs/FEATURES_MODERNIZATION_CAPABILITY_REVIEW.md`; add final verified rollout evidence. |
| Tests, build, accessibility, responsive and performance | In progress | 105 SEO tests and 2 playback policy tests passed; webpack production build passed before latest small adjustments. All 192 sitemap URLs returned 200 without a detected noindex/404 shell. Eleven key routes showed no page errors or horizontal overflow at 1440, 390 and 360px. A real browser completed AI → Website → Booking → Payments → Team → AI in 28.41s. Focused axe checks passed after new-section contrast corrections; full-page booking and pricing contrast fixes need a repeat scan. Local Turbopack fails because this existing worktree's dependencies are symlinked outside its root; real Render staging builds run independently. |
| Staging and production | In progress | Render staging `schedulaa-marketing-staging` has auto-deploy off. Staged commit `e1d964af` built successfully and returned `noindex, nofollow`; 69 internal links and fragments passed on the immediately preceding candidate after anchor repairs. Production `schedulaa-marketing` tracks `main` with auto-deploy on. Verify final candidate on staging before pushing main. |

## Routes and review coverage

The exhaustive registered-route source is `src/lib/seo/routeRegistry.ts`; its compare, alternative and blog routes are derived from their respective content registries. Changes in this phase affect `/en`, `/en/features`, `/en/ai-assistant`, `/en/website-builder`, `/en/booking`, `/en/workforce`, `/en/commerce`, `/en/business-finance`, `/en/business-finance/invoices`, `/en/marketing`, `/en/marketing/clients-360`, `/en/payroll`, `/en/pricing`, `/en/docs`, `/en/resources/automation-checklist`, and shared navigation. The payroll and marketing social metadata configuration is also repaired. Existing specialized pages are retained; their inclusion in the registry is not proof that every audit recommendation has been implemented or validated.

## Rollback boundaries

With dependencies reviewed, revert the relevant commits rather than resetting shared branches: `73d2c30f` (shared workflow visuals and product pages), `724cd524` and `d67eebd2` (Client 360), `1905def0`, `08f11f9b` and `af3acd7d` (customer journey), `60de837f` (editorial), `fde8ed8b` (AI page), `f8d07489` and `d4a6928a` (navigation), `6578d433` (pricing), `2bf2df48`, `e1968f70`, `6134a4e9` and `e4f55a09` (SEO/resources and staging), `41843acd` and `9c379c76` (documentation anchors and claim guard), `6bc4f626` and `e1d964af` (finance, Features, payroll), `676bdb70` (website illustration copy), `544a920b` and `f44a6543` (showcase heading and contrast), `4e50b371` (production preview guard) and `c292d28b` (main landmarks). Revert later dependent changes before earlier shared ones and review each diff. Full original marketing state is preserved at `marketing-before-ai-repositioning-20261223`; rollback of a live deploy requires a separately verified operational plan and must not discard unrelated later work.

## Separate product opportunities and release boundaries

One-request complete AI website creation and paying an existing invoice with Tap to Pay remain separate product investigations, not promises in this phase. Client 360 combined cross-product purchase history, cross-currency/refund handling and deduplicated lifetime value remain enhancement opportunities. No backend, application frontend, mobile, payment, billing or tenant website code is changed here. Phase 1 external-assistant entitlement enforcement remains a separate release dependency; the marketing eligibility flag must not be enabled until it is deployed and verified.
