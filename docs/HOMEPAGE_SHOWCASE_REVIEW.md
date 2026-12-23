# Homepage showcase review checkpoint

The gated, noindex `/en/internal-preview/homepage` preview is an English-only
copy of the current homepage composition, with the approved Hero-copy flag and
the old Reviews gallery replaced by the isolated showcase. The actual homepage
component and all earlier preview routes are unchanged. This is a review
fixture, not a production integration. It intentionally keeps the other
homepage sections in their original order. The CTA to an AI product page
continues to use the existing Features destination until that page exists.

The showcase's scene registry currently renders only AI Assistant, Online
Booking and Team Scheduling. Website Builder belongs between AI and Booking,
and Payments & Invoicing between Booking and Team, when approved assets and
content are supplied. The prototype shares existing C/D/D2 preview styles;
extract a stable, independently owned shared component and styles before
production integration. Do not remove D2 while this preview imports its CSS.

Local production-build comparison at 1366×768, five fresh headless-browser
loads per route, cache disabled, external requests blocked and no network or
CPU throttling: median DOMContentLoaded was 177 ms on `/en/` and 135 ms on
the preview; observed median LCP was 200 ms versus 252 ms; median encoded
resource bytes were 985,480 versus 1,005,164. This was measured before the
small follow-up scene-registry refactor. This is a local directional
comparison, not a Lighthouse run or a field-performance estimate; the first
route was measured before the second and OS/server caches were warm. Repeat
under representative network and device conditions before release.

## Education and Insights investigation

The English section uses `src/vendor-forex/src/components/home/Blog.tsx` and
`src/legacy-content/features/landing-features.json` via `getLandingSource`.
The three images are chosen by array index, independently of article identity:

| Heading | Current visual | Destination | Finding |
| --- | --- | --- | --- |
| Multi-location staffing | `showcase/job-posting-4d.png` | `/blog/multi-location-staffing` | Job posting is not the staffing guide; the live URL returned HTTP 200 but generic missing-post metadata, and the slug was not found in the local post registry. Verify the actual rendered not-found behavior before treating it as a valid guide. |
| Online booking and scheduling | `showcase/w2.png` | `/booking` | W-2 visual is unrelated; the destination is the booking product page, not a webinar. |
| Automation kickoff worksheet | `t4-screen.png` | `/resources/automation-checklist` | T4 visual is unrelated; the live destination returned HTTP 404. |

The component fabricates a fallback publication date of January 1, 2025 and
estimates read time from the short card description, not the destination's
actual article metadata. It computes translated labels for fa, ru and zh,
with English fallback for other locales; nine `landing-features*.json` locale
files contain content and links, while `getLandingSource` also selects
homepage-specific locale content where present. Blog card images currently use
generic `alt="blog"`. Before replacing content, verify all localized routing,
destination metadata and actual availability; do not create a fake PDF or
claim a product page is a webinar.

Recommended visuals: a multi-location schedule and coverage illustration; a
booking calendar and confirmation; and an illustrated connected workflow with
an authentic automation guide. Use fictional data and the approved restrained
blue/cyan/peach visual language. No guide images, links or content are changed
in this checkpoint.
