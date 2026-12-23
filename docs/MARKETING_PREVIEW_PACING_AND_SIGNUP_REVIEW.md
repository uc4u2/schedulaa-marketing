# Marketing preview pacing and conversion review

2026-12-23. Local preview only; no product or authentication behavior changed.

## Playback

The prior B2 progress animation ran for 13.5 s (AI), 13.5 s (website), 8.5 s (booking), 14.5 s (payments), and 8.5 s (team): 58.5 s per active cycle. A previously recorded cycle returned to AI in approximately 58.1 s. Its entire scene stopped on pointer hover and on any focus, including a mouse click. This explains two reproducible causes of the owner's observed apparent stall; the exact individual occurrence was not recorded and other causes cannot be excluded.

The marketing timing profile in `B2Showcase.tsx` now targets 5.5/6/5/6.5/5 seconds, including approximately one second of completed-result hold. The B2-scoped CSS retunes the AI preparation, card, approval and result beats and other scenes' animation durations. Original Muse source and original Option D timing are unchanged. A pointer resting over the showcase or a mouse-selected tab no longer pauses it. Explicit pause, keyboard-visible focus, touch interaction, reduced motion, hidden tabs and offscreen behavior still suspend playback. Scrolling the stage out of view will therefore intentionally pause it.

## Signup and login investigation

The current `frontend/src/Register.js` posts first and last name, email, phone, password, timezone, role and acceptance of terms to `/register`, then navigates to login with plan context when selected. `backend/app/routes.py:register` validates account data and creates a company for the manager path. The inspected registration request has no card field; this supports saying account registration itself does not collect a card. Whether every selected-plan trial, downstream checkout and regional configuration can start without a card was not verified, so do not generalize that claim to paid trials without checking the subscription path.

No Google or Microsoft signup option was found in the inspected registration UI or route. Existing Google OAuth found in the backend is for Google Calendar, not evidence of social sign-in. Full repository/provider configuration and current deployed behavior were not exhaustively verified. A separate social-signup enhancement would require an identity-provider flow with verified email, account linking, tenant creation and role protections, existing terms acceptance and recovery/security rules; it must not silently link accounts solely on unverified email.

The marketing navbar's existing destinations are `/login`, `/manager/dashboard` and `/employee`, routed through `buildAppUrl` in `src/data/navbar-data.ts`. Premium preview consolidates desktop access into a keyboard-operable menu but keeps the existing URLs; the existing mobile navigation remains unchanged. Current signed-in session behavior across the marketing/application boundary was not independently tested.

## Feature visuals

The refined category directory and corrected carousel labels are isolated to `/en/internal-preview/features-refined`; the prior Features preview remains available. The first carousel node's legacy ID is corrected only in the refined view, and the time-tracking image is no longer labelled availability. Existing static images still contain small embedded lettering; replacing those with purpose-built Muse illustrations would be valuable for finance/invoicing, field operations, Client 360 and payroll, and was not attempted in this checkpoint.
