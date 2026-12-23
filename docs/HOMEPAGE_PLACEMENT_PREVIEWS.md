# Homepage placement previews

`/en/internal-preview/homepage-a` retains the original Hero visual and puts
the showcase immediately below it. `/en/internal-preview/homepage-b` uses an
experimental unified Hero and showcase. Both are gated by
`MARKETING_INTERNAL_PREVIEW=1`, noindex, and leave the production homepage and
previous homepage preview unchanged. They share a placement-enabled copy of
the homepage composition; the original remains the default.

The four completed scenes are AI Assistant, Website Builder, Online Booking,
and Team Scheduling. The animation clock uses the Web Animations API and drives
the progress indicator and the next-scene transition; each scene gets its
actual duration plus a 1.5-second hold. It is paused for explicit pause,
hover, focus, touch, offscreen intersection, a hidden document, or reduced
motion. Manual navigation and replay retain explicit pause. Payments is not
registered until its real artwork and content are supplied.

The supplied Website Builder Muse source is a 12-second, 1600×1000 HTML
animation. This preview recreates it in native components using its two
photographs and the fictitious `.example` domain; no original script or video
is served. Confirm rights to the supplied imagery before publication.

The assistant tools support reading a catalog, editing bounded private
website sections and settings, previewing drafts and requesting a separate
revision-checked publish approval. They do not establish that the whole
illustrated landscaping site can be generated from one sentence in a single
operation. A production demonstration should verify the provider flow and, if
necessary, add an approved end-to-end composition workflow, media selection,
and explicit publication review before making that stronger claim. See
`app/tenant_assistant/extended_tools.py` and `domain_tools.py` in the backend.
No backend behavior is changed by these previews.

## Local validation notes

A real-time cycle observed AI → Website → Booking → Team → AI at roughly
0, 13.5, 27.1, 35.7 and 44.3 seconds. The recording was taken before a
follow-up change increasing the visibility threshold from 12% to 30%; the
showcase was fully visible during the recording. The hidden-tab test simulated
the browser visibility event and is not a real background-tab performance test.

Four fresh local headless-browser loads per route at 1366×768, cache disabled,
third-party requests blocked, no network/CPU throttling: median LCP was
approximately 178 ms for the current homepage, 238 ms for A and 188 ms for B;
initial observed CLS was zero for all; median encoded resource bytes were
approximately 985,502, 945,537 and 683,335 respectively, including encoded JS
of 373,653, 349,066 and 349,066 bytes. These measurements preceded a small
visibility-threshold and unchanged-default-layout adjustment; they are local
directional evidence, not Lighthouse or field metrics, and do not measure
animation frame rates or layout shift through an entire cycle.
