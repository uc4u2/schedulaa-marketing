# Option C: isolated motion prototype

The `/en/internal-preview/c` route is an opt-in, no-index preview. It is not
included in the production homepage, sitemap or navigation. The server-side
`MARKETING_INTERNAL_PREVIEW=1` flag is required to render it. See the existing
marketing AI repositioning manifest for the known disabled-preview HTTP status
limitation and the preserved production baseline.

Three fictional workflows use CSS/SVG, the existing Next.js image optimizer,
and no new animation dependency. Each sequence runs once for seven seconds;
the visitor can pause, resume, replay or choose a different workflow. IntersectionObserver
pauses animation when the illustration is offscreen. Reduced-motion users and
server-rendered markup receive a meaningful final static composition. There is
no automatic rotation between workflows. The 60-minute duration is an
illustrative value for the reviewed service, not an automatic published action.

The service and staff imagery comes from existing marketing repository assets:
`public/images/marketing/salon-services.webp` and
`public/images/marketing/avatars/ns-avatar-{5,6,8}.png`. These are used only
for the isolated concept; confirm their usage rights and provenance before any
production rollout. No tenant data or competitor assets are used.

To remove Option C without touching A, B or the Hero preview, revert the single
commit that adds `OptionC.tsx`, `internal-preview/c/` and this document. The
previous preview architecture and its own reversal steps remain documented in
`MARKETING_AI_REPOSITIONING_CHANGE_MANIFEST.md`.

This prototype does not deliver the future AI, commerce, payments or Client
360 pages, and it does not deploy the separately pending assistant entitlement.
