# Selected marketing integration: local review

## Phase 3 visual refinements (candidate)

Production baseline: `5d753b7792d434515cdabd0f75e54caa591d8bdc`, preserved by local tag `marketing-before-visual-refinement-20261223`. The English homepage customer journey uses four fixed-height stages, a 4.5-second visibility-aware rotation and a separate pause control. Its client illustration intentionally labels appointment payments, not combined cross-product lifetime value. The editorial carousel advances every five seconds with reduced-motion, visibility and interaction safeguards. The product menu retains the original destinations and adds compact four-column grouping; Escape returns focus to its trigger. The English Commerce hero retains the detailed checkout and shipping boundaries below the hero. Paid external-assistant plan claims remain gated by the separate entitlement release.

The Commerce hero uses the supplied 6.5-second Muse website edit (1,664,528 bytes) and its 105,614-byte source poster, delivered as a priority-optimized responsive image. Its original editable 1600×1000 source uses a 13-second imperative timeline and remains outside the repository along with the social edit. The poster displays immediately and playback skips the empty opening, suspends offscreen or in hidden tabs, respects reduced motion and exposes an explicit pause control. Existing product-order and EasyPost documentation confirms tracked inventory, checkout, shipping rates and manager-initiated label creation; the animation does not represent automatic shipment. The animation is not duplicated on the Features page, keeping its first-load weight focused on the Commerce route. Restore the previous Commerce implementation by reverting the focused Commerce commits after checking dependent changes.

These changes affect marketing presentation only. Existing five-scene hero timing, application billing, tenant data and payment behavior are unchanged. Roll back the Phase 3 commits in reverse dependency order or redeploy the verified prior marketing revision; check current `main` and auto-deploy state before any rollback.

The candidate integrates the selected English homepage, Features landing page and AI Assistant page locally. No deploy or application/backend change is included. The pre-integration marketing branch head is `26fba0a1`; the production backup tag remains `marketing-before-ai-repositioning-20261223`. `/en/internal-preview/homepage-b2-premium` and `/en/internal-preview/features-refined` remain available when `MARKETING_INTERNAL_PREVIEW=1`. Disabled preview paths are rejected before streaming with a 404 and `X-Robots-Tag`.

## Playback evidence

The cold-cache, fresh-browser run on the Premium preview ran 190 seconds with the pointer over the artwork: six complete 28-second cycles, no observed pause events, and a two-cycle real-time recording at `release-evidence/marketing-ai-20261223/premium-two-cycles-realtime.webm` under the workspace. A second 171-second run on the integrated homepage sampled the final success state in every one of six complete five-scene cycles. A small partial seventh cycle was not counted. Warm navigation, repeated and rapid tab selection, resize, offscreen return and a real headless browser tab switch passed separately. `tests/showcase/playback-policy.test.ts` guards against pointer-focus pausing and checks keyboard and environmental pause cases. This evidence does not substitute for a physical device or every browser's rendering behavior.

Recorded Premium transition offsets in seconds began 0, 4.899, 10.963, 16.050, 22.609, 27.650, 33.204, 39.262, 44.319, 50.880, 55.984; the recording starts partway through the first AI scene. A separate fresh-load check without scrolling or refreshing observed AI → Website Builder at both 1440×900 and 390×844.

## Integration and independent rollback

| Change | Local commit / rollback |
| --- | --- |
| Primary CTA | `87b708ec` |
| Shared navigation | `6e274c2b` (depends on earlier `c34728c2` preview baseline) |
| Guides | `3bf3d6f8` and `9d48ae0b` |
| Preview 404 and locale proxy | `86a91b56`, `d93bb41a`, `71b615f9` |
| Shared showcase extraction and policy test | `c8099cae` |
| Homepage | `4ac48077` |
| Features route | `b59a5765` |
| AI page and Product navigation | `d4e9343a` |
| Contrast and accurate workflow copy | `e8da448e`, `9d48ae0b` |

Revert dependents before shared extraction: first revert AI (`d4e9343a` and its dependent copy changes), Features (`b59a5765`), and homepage (`4ac48077`) as appropriate; then revert extraction `c8099cae` only after restoring imports used by previews. Navigation and Guides can be reverted separately subject to their later contrast/copy commits. Use the actual Git diff to resolve shared files; don't blindly revert across dependent commits. The full baseline can be restored on a separate branch at the production backup tag. Never reset or discard unrelated work.

## Release gates and scope

- Phase 1 external-assistant paid entitlement commits are separate and **not deployed** in this work. Do not publish the AI plan claim until enforcement is deployed and verified; retain the excluded-regression baseline comparison, accessible paid/free screenshots and real provider connection/approval test.
- AI-assisted complete website generation from one request and settling an existing invoice via Tap to Pay remain distinct product investigations, not verified end-to-end capabilities. Showcase copy describes supported draft changes and separates finance links from in-person payments. The website animation is illustrative, not proof that one request generates a complete site.
- English is the only indexable locale for `/`, `/features` and `/ai-assistant` under the existing locale policy. Non-English routes should redirect to the English canonical until complete translations are reviewed; the AI navigation label has localized wording, not a translated AI product page. Persian and Arabic real-content/RTL acceptance remains a release item.
- On this local Next 16 build, the original root `middleware.ts` was not invoked, producing incorrect locale redirects/canonicals. `src/proxy.ts` now delegates to that existing middleware after checking preview access. This intentionally restores documented locale behavior and is cross-cutting; verify its redirects, cookies, canonical/hreflang and legacy-route effects on staging before any release.
- Original Hero artwork still has small embedded text. Further bespoke artwork for Client 360, field operations and payroll is an optional future enhancement.
- The repaired Guides use existing article records and real publication dates, without guessed reading time. The old multi-location, booking and automation-checklist destinations are not reused. Existing linked article content, especially historical absolute claims, still needs editorial review before promotion.
- Authenticated/signed-in navbar behavior and real external-provider workflows were not tested against production. All product, entitlement, payment and provider claims require a final owner review before release.
