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
| M04 | `2ffa9643` | Return an explicit 404 for disabled preview routes | Independent fail-closed middleware guard for the preview path. |

The IDs describe checkpoint work only; no gallery replacement, AI demo,
product page, pricing claim, navigation, translation rollout or M05–M16
production implementation has been completed. The CTA is a preview note, not
a working AI demonstration. Do not publish a paid-assistant claim before the
separate Phase 1 enforcement is deployed and verified.

## Reversal and reapplication

The full reverse sequence was tested in `/tmp/schedulaa-marketing-ai-rollback-check`:

```sh
git revert --no-commit 2ffa9643 89bd58c5 3cdd0cee e2d22a7c 8ccbafcb e1f64e3d
git diff --cached --quiet marketing-before-ai-repositioning-20261223 -- . ':(exclude)docs/MARKETING_AI_REPOSITIONING_CHANGE_MANIFEST.md'
```

The resulting code tree matched the verified baseline (the handoff document is
intentionally retained). In the same isolated check,
reapplying only the M04 component and style paths preserved the original Hero,
showcase and gallery. Reapply this checkpoint to the exact baseline with
`git cherry-pick e1f64e3d 8ccbafcb e2d22a7c 3cdd0cee 89bd58c5 2ffa9643` in order.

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
