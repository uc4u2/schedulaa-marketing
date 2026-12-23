# Option D: isolated Muse showcase preview

`/en/internal-preview/d` requires `MARKETING_INTERNAL_PREVIEW=1` and emits
noindex/nofollow metadata. It is not included in the public homepage or sitemap.
Options A, B, C and the Hero preview remain separate and unchanged. The known
disabled-preview HTTP-status limitation is documented in the existing manifest.

The supplied Muse ZIP contains one self-contained 1600 × 1000 HTML composition,
two photographs, Inter font files and a screenshot-based rendering script. The
provided MP4 is 12 seconds at 30 fps, with no audio. Option D recreates its
timing with React, CSS and SVG, reuses the supplied photographs with Next image
optimization, and does not execute the supplied rendering script or bundle its
fonts. The product illustration is deliberately fictional. Confirm rights for
the supplied photographs before any public rollout.

The supplied reference depicts the new service as bookable online. In the
assistant backend, `_services_create` creates a pending operation for human
approval and defaults `is_active` to false. The preview therefore calls the
result a draft instead of claiming it is already public. It still shows the
orange approval, cursor, green approved state and success notification.

The native composition permits responsive reflow, editable copy and reduced
motion without shipping a large video. A video would retain precise original
motion but bake text into pixels, need alternate localized assets and require
additional handling for mobile and reduced motion. Option D currently repeats
Option C's showcase shell and other two scenes to keep this visual experiment
independently reversible; if selected, extract a shared shell and scene
contract before extending the design. The AI CTA currently leads to the
existing features page because a dedicated AI product page is not yet part of
this checkpoint.

Native CSS animations run once, pause when the stage is outside the viewport,
and expose pause and replay controls. The final illustrated state is also the
static reduced-motion/server-rendered presentation; no video poster is loaded.
On the measured 1440px local development preview, the AI images transferred
24,992 encoded bytes after Next image optimization versus 2,510 bytes for
Option C's AI image. The original MP4 is 2,117,340 bytes and the supplied
poster is 84,572 bytes. These are asset comparisons, not production Core Web
Vitals measurements.

To independently remove this experiment from a clean branch, revert its adding
commit. Do not revert Option C or the prior Hero changes. No production
deployment is authorized by this prototype.
