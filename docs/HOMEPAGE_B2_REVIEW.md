# Homepage B2 and Features Hero reuse previews

The gated, noindex `/en/internal-preview/homepage-b2` is a visual review only.
It preserves A, B and the live homepage, and adds the five-scene cycle. The
Payments scene is a native reconstruction of the supplied 13-second Muse
composition; the figures and names are fictional. No Stripe object, payment
or customer record is accessed. The phone's success panel is opaque and the
invoice action changes from payment-link state to payment-received state.

The customer-facing copy includes Tap to Pay as requested by the owner. The
inspected backend `BUSINESS_FINANCE_SOURCE_OF_TRUTH.md` establishes estimates,
invoices and hosted payment links, but this checkpoint did not verify Tap to
Pay against the current mobile implementation or confirm how its settlement
maps to a Finance invoice. Verify the relevant mobile repository and provider
configuration before production claims or before depicting a particular
in-person settlement path as an invoice payment.

The user-supplied website animation is illustrative. The current assistant
supports bounded private draft edits and separately approved publishing; the
one-prompt creation of the complete pictured website is not verified. A small
future improvement should reuse those tools to collect requirements, select
an eligible theme/content pack, propose a reviewable draft and let the owner
explicitly approve publication, without replacing unrelated drafts or
weakening tenant, permission or audit boundaries.

The opt-in `/en/internal-preview/features-reuse` demonstrates the original
Hero on the Features page and adds a concise AI, commerce/shipping and finance
intro. It is not a completed localization or comprehensive Features-page
rewrite. The existing public Features page remains unchanged by default.
Before any rollout, review translated content, product availability, Hero
return-intent links, media usage rights, SEO and the Phase 1 assistant release.
