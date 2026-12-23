# AI repositioning: first visual checkpoint

This is an isolated visual review, not a production release. The existing home
page and gallery remain in place. Preview routes require the server-side
`MARKETING_INTERNAL_PREVIEW=1` setting, are not linked from production
navigation, and emit `noindex, nofollow`. The Hero preview keeps the existing
showcase and imagery. The AI action button leads only to an explicit preview
note until a real demonstration is implemented.

## Baselines (verified 2026-12-23)

- Production `schedulaa-marketing`: `d72d116f566810dc89bc5a20cceb2535b97ce117`,
  Render deployment `dep-dcie572jnfac738alorg`; `main`, auto-deploy on.
- Staging `schedulaa-marketing-staging`: `7500493ff101f46e9f26b43fd16d1092379ac7a0`,
  Render deployment `dep-db97jhon74is738naj0g`; `main`, auto-deploy off.
- Original local checkout: `e152c4ab1b22061fbc1c6f10f8b40d3566c367c7`.
- Local backup tag: `marketing-before-ai-repositioning-20261223`.
- Baseline screenshots and basic timing/SEO observations:
  `/home/uc4u2/work/scheduler2/release-evidence/marketing-ai-20261223`.
  Timings are single browser observations, not a controlled Lighthouse audit.

## Changes and dependencies

| ID | Commit | Scope | Dependency and reversal |
| --- | --- | --- | --- |
| M04 | `e1f64e3d` | Original three fictional workflow components and styles | Independent assets; remove only after removing preview consumers. |
| M01 | `8ccbafcb` | Opt-in Hero headline preview | Original Hero remains default. Later M02 commits depend on this optional prop. |
| M02 | `e2d22a7c` | Preview supporting copy, CTA, gated routes | Depends on M01 and M04. Route currently provides both Hero and product previews. |
| M04 | `3cdd0cee` | Formatting, keyboard-accessible workflow controls | Depends on the preview route and M04 assets. |
| M02 | `89bd58c5` | Hero preview contrast/alignment and compact mobile visual | Touches both Hero and M04 styles; reverse by path if retaining one side. |
| M04 | `2ffa9643`, reverted by `1bd3f983` | Attempted explicit 404 for disabled previews | Removed after the production-style build showed the existing root middleware was not active. |
| M04-C | `5181abae` | Independent animated Option C preview and its documentation | Adds only new files; revert this commit to remove C while preserving A, B and the Hero preview. |
| M04-D | `68569412` | Muse-based Option D preview and source images | Depends on C styles; D2 and the homepage preview also reuse its CSS and images. Remove consumers before reverting. |
| M04-D2 | `65f14268` | Approved inset showcase design preview | Depends on C and D styles; the homepage preview also imports D2 styles. |
| M05-preview | `263b2685` | Gated full-homepage review fixture and guides investigation | Depends on the Hero preview and C/D/D2 preview styles. The real homepage remains unchanged. |
| M05-registry | `6bdffc72` | Scene registry for the homepage review fixture | Depends on `263b2685`; reverse this before reversing the fixture. |
| M04-Muse-site | `657d816e` | Supplied Website Builder images | Used by the placement showcase; revert only after its consumers. |
| M04-autoplay | `6b4557d8` | Shared autoplay, Website Builder scene and placement CSS | Depends on prior C/D/D2 styles and Muse images. Autoplay and the new scene share a component and are not independently revertible as commits. |
| M09-A | `8657a735` | Shared placement logic and route A | Depends on the autoplay showcase and the original preview layout. It also contains the shared conditional for B. |
| M09-B | `08be47db` | Route B | Depends on M09-A's shared conditional and autoplay showcase. |
| M09-sizing | `d30e7a6f` | Stabilize tablet/mobile scene height | Depends on M04-autoplay styles; reverse before removing those styles. |
| M04-payment | `62cd64b2` | Native payment scene | Used by B2; remove B2 before reverting. |
| M09-B2 | `80879a68` | Five-workflow B2 Hero and scene styling | Depends on prior placement styles, layout and payment scene; B remains the default for its route. |
| M10-preview | `995e07fa` | Features Hero reuse and content preview | Opt-in prop and separate route; existing public Features page remains the default. |
| M09-B2-mobile | `bf25cb3c` | Place B2 artwork earlier on mobile | Depends on B2 Hero styling; reverse before B2. |

The IDs describe checkpoint work only; no gallery replacement, production AI demo,
product page, pricing claim, navigation, translation rollout or M05–M16
production implementation has been completed. The CTA is a preview note, not
a working AI demonstration. Do not publish a paid-assistant claim before the
separate Phase 1 enforcement is deployed and verified.

## Reversal and reapplication

For this checkpoint, revert the optional Features preview with
`git revert 995e07fa`. Remove B2, then its payment scene, with
`git revert bf25cb3c 80879a68 62cd64b2`; reapply in the opposite order. B2's Hero and
workflow-specific colors share one preview commit; they are not independently
reversible as commits. These sequences have not been separately rehearsed.

For placement previews, remove B with `git revert 08be47db`. To remove both
placements and the added shared implementation, reverse in order:
`git revert d30e7a6f 08be47db 8657a735 6b4557d8 657d816e`; reapply in reverse dependency
order with `git cherry-pick 657d816e 6b4557d8 8657a735 08be47db d30e7a6f`. Keep this
manifest in sync. This sequence has not been rehearsed in a separate worktree.

To remove only the full-homepage review fixture on a clean branch, use
`git revert 6bdffc72 263b2685`; reapply with `git cherry-pick 263b2685 6bdffc72`. Its files
are separate from D2 and earlier previews. To remove all later prototypes,
remove the homepage fixture first, then D2 (`65f14268`), then D (`68569412`)
and their associated manifest entries before applying the older C instructions
below. Reapply in dependency order. These later reversals are documented but
have not been rehearsed in a separate worktree; do not assume they are tested.

The original checkpoint code reversal was tested in `/tmp/schedulaa-marketing-ai-rollback-final` before the middleware attempt was reverted and Option C was added. On the present branch the middleware change and its revert cancel. To remove Option C and the earlier preview code, reverse them in this order:

```sh
git revert --no-commit 5181abae 89bd58c5 3cdd0cee e2d22a7c 8ccbafcb e1f64e3d
git diff --cached --quiet marketing-before-ai-repositioning-20261223 -- . ':(exclude)docs/MARKETING_AI_REPOSITIONING_CHANGE_MANIFEST.md'
```

The earlier test matched the verified code baseline (the handoff document was
intentionally retained); the expanded sequence including C still needs a full
worktree rehearsal. In the same isolated check,
reapplying only the M04 component and style paths preserved the original Hero,
showcase and gallery. Reapply this checkpoint to the exact baseline with
`git cherry-pick e1f64e3d 8ccbafcb e2d22a7c 3cdd0cee 89bd58c5` in order.

When the flag is absent, the local production-style build returned a no-index
not-found shell with HTTP 200; the preview content was not present. Explicit
404 status remains a release-hardening item. Do not activate or change the
site-wide locale middleware merely to correct this isolated preview route.

Selective reversal is **not yet a set of independent one-click reverts**:
M02's route connects both concepts to the Hero preview, and `89bd58c5` mixes
readability changes in two files. To retain only product assets on the exact
baseline, apply the path-limited diff for `ProductVisuals.tsx` and
`preview.css`; a separate preview route must then be added. To retain only the
Hero copy preview, carry the Hero changes and a Hero-only route, without the
product imports. Split these boundaries before any final M01–M16 release;
do not blindly revert one dependent commit on a shared branch.

## Later Phase 1 release gate

- Compare the two excluded assistant regression failures against the prior
  backend baseline.
- Preserve/review accessible paid and locked desktop and mobile screenshots.
- Run a real provider connection and approval test before release.

## Features modernization visual checkpoint

- `66e5fb0e`: B2-only Hero spacing and launcher behavior, plus neutral data attributes on the shared launchers. Revert with `git revert 66e5fb0e` after reverting dependent preview adjustments.
- `e8ad9f16`: English no-index Features modernization preview, opt-in original Hero copy and internal capability investigation. Revert with `git revert e8ad9f16`; the regular `/features` implementation remains untouched.
- `ef43e3c0`: reuse floating-control protection on the Features preview. `b8e32a14` restores the existing search-intent links in that preview.
- Revert the Features preview in dependency order: `git revert b8e32a14 ef43e3c0 e8ad9f16`. Revert `66e5fb0e` afterward only if also rolling back the B2 refinements.
- Previews do not establish localization, SEO-content parity, provider compatibility or production readiness. See `FEATURES_MODERNIZATION_CAPABILITY_REVIEW.md` before any publication.

## Pacing and premium preview checkpoint

- `93578f65` updates only the B2 showcase timing and interaction policy. The original Muse and earlier D previews are not retimed. Revert with `git revert 93578f65` after reverting dependent preview commits if necessary.
- `ab771513` introduces the isolated Premium Hero preview. `c34728c2` adds its independent preview-only navigation experiment; revert navigation first, then the Hero.
- `a2aa4500` and `523b9add` add and refine the independent Features preview. Revert `523b9add` before `a2aa4500`.
- Playback, signup and Hero-art review are recorded in `MARKETING_PREVIEW_PACING_AND_SIGNUP_REVIEW.md`. All preview routes remain noindex and disabled without the local preview flag.
