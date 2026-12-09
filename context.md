# Gallery Project Context

## Current state

- The project is an Angular art gallery deployed on Netlify, with artwork metadata, image storage, and protected upload functions provided by Supabase.
- The gallery is a vertically scrolling, single-artwork-per-screen experience.
- Desktop artwork cards alternate sides: the first has text left/image right, the next image left/text right. The artwork description is grouped with the title, medium/size, and artist.
- The image's aspect ratio and max-height sizing are preserved. The most recent local CSS change removes the flex-growing image wrapper and its tinted background, which were creating the visible beige gap around portrait artwork.
- Text sizes were increased by about 15% in the previous change.
- On mobile, cards stack text and image vertically and now use content-driven height rather than a full viewport minimum, avoiding large blank areas between artworks.
- Desktop cards alternate sides; the first is text-left/image-right, the next image-left/text-right.

## Files and recent changes

- `src/app/gallery.component.html`: artwork markup; each card uses `.artwork-content`, `.artwork-text`, and `.artwork-image`.
- `src/app/gallery.component.scss`: desktop alternating layout, mobile stacked layout, image sizing, and text styles.
- Latest local edits restore alternating desktop card direction and remove flex centering/background from `.artwork-image`.
- The prior text-size adjustment is committed as `f33a592` (`Remove image gap and enlarge gallery text`).
- The latest layout edits are **not committed or pushed** yet. Check `git status` before proceeding.

## Project structure overview

- `src/`: Angular app entry point, global styles, routing, root component, gallery and upload components, artwork model/service, Supabase browser config.
- `public/`: favicon and static assets; `public/assets/artist-portrait.jpg` is used on the site.
- `supabase/schema.sql`: database and storage schema.
- `supabase/functions/`: `auth`, `artworks`, and `upload-url` Edge Functions plus shared helpers.
- `netlify.toml`: Netlify build/deploy configuration. `netlify/functions/` exists but Supabase Edge Functions provide the API.
- `gallery-data/uploads/`: local data/uploads directory.
- `_unused_images/`: images moved out of the web app's root so they are not included as regular app assets. Keep them unless the user explicitly asks to delete them.
- `PROJECT-NOTES.md` and `README.md`: existing project/setup notes.

## Verification

- `npm run build` passed after the latest gallery layout edits. Angular reports the existing `gallery.component.scss` component-style budget warning (stylesheet exceeds the 4 kB budget).
- `npm test -- --watch=false` passed after the text-size change; run again if future code changes affect behavior.
- `git diff --check` passed after the latest layout edits.

## Next session

1. The collection migration and updated `artworks` Edge Function are now deployed to Supabase production.
2. Live read checks passed: `main` returns 89 artworks all tagged `main`; `external` returns an empty list with HTTP 200.
3. Review the upload form locally. The end-to-end external upload flow can now be tested after the frontend changes are committed/deployed; avoid uploading test artwork unless intended.
4. Check the mobile site after deployment, especially image sizing, text/image spacing, and the reduced space between cards.
5. Local frontend and docs changes still need review, commit, and push before appearing on Netlify. Ensure `supabase/.temp/` and local screenshots are excluded:

   ```bash
   git status
   git add src/app/gallery.component.html src/app/gallery.component.scss
   git commit -m "Fix artwork image spacing and restore alternating layout"
   git push origin main
   ```

5. After Netlify deploys, hard-refresh the site and confirm the beige side panels are gone. If a gap remains, inspect whether it is part of the uploaded image itself; do not crop or distort artwork without approval.

## External gallery data/API work

- Agreed external-work fields: the name/title field is used for the work's number/reference; artist, technique/style, and size are required; description is optional. Keep all UI text in Russian.
- Added `collection` (`main` or `external`) to the Angular artwork model and Supabase schema. Existing rows default to `main`.
- `GET /artworks` defaults to `main`; it accepts `?collection=external` or `?collection=all`. Upload management still defaults to the main collection until its UI is updated.
- POST defaults missing collection to `main` for backward compatibility. Main works still require a description; external descriptions can be empty.
- Migration `supabase/migrations/20261205190000_add_artwork_collections.sql` has been applied to Supabase production.
- The updated `artworks` Edge Function has been deployed to Supabase production.
- `npm run build`, `npm test -- --watch=false`, and `git diff --check` passed for this data/API step. Deno CLI was not available locally, so the Supabase Edge Function was reviewed but not run through `deno check`.
- Added the Russian collection selector and conditional title/description labels to `/upload`; the management list requests all works and marks their collection.
- Added `/external-gallery`, with a link from the home-page intro and a route back to the main gallery. It reuses `GalleryComponent` and filters by collection. For compatibility with the currently deployed old API, untagged existing records are treated as `main`, so they are not mistakenly shown in the external gallery.
- External uploads should not be submitted until after the database migration and updated `artworks` Edge Function are deployed; the old function does not persist collection.
- The new external gallery is available for local UI review at `http://localhost:4200/external-gallery` while `ng serve` is running.
- Local browser check confirmed `/external-gallery` renders its Russian heading and empty-state message without showing existing untagged main-gallery records.
- Live API checks returned HTTP 200 for `?collection=main` (89 records) and `?collection=external` (0 records). All records returned by the main filter were tagged `main`.
- On 2026-12-05, the first external artwork appeared in the live API (title/number `1`, collection `external`), but did not show in the upload management list because `getArtworks('all')` omitted the `collection=all` query parameter. Fixed the request and added `artwork.service.spec.ts` to cover it.
- Follow-up production verification: `main` returns 89 and `all` returns 91, including external works numbered `12` and `1`. Netlify serves the updated `main-4JU5WGCA.js` bundle, and `/external-gallery` renders both external works. The shared `/upload` browser page is currently logged out, so the authenticated management list cannot be directly verified from this session; after signing in there, hard-refresh if the page had been left open before deployment.
- On 2026-12-05, fixed narrow-screen gallery layout: centered column children had shrink-to-fit widths, making artwork text wrap into a narrow column. At the mobile breakpoint, `.artwork-text` and `.artwork-image` now take the available width; image height limits and desktop alternating layout remain unchanged. Build and tests pass.
- On 2026-12-09, adjusted spacing for reversed desktop cards by moving the text-side padding to the left on alternating cards, resetting it on mobile. The external gallery intro now omits the artist portrait and uses collection-focused copy; the "Внешняя галерея" heading remains. Updated the artist's displayed name throughout the site to the requested lowercase Russian spelling `симон слуцкин`.
- On 2026-12-09, added an artwork lightbox to both galleries: clickable image with expand icon, dark blurred full-screen preview, artist-only caption, close button, Escape/backdrop dismissal, body scroll lock, and focus restoration. Verified open/close, caption, keyboard focus, and mobile sizing in the local browser.
- On 2026-12-09, added visual rhythm between artwork cards with alternating existing surface/paper colors and a soft warm divider, without changing artwork sizing or typography.
- On 2026-12-09, added active-state navigation buttons for both galleries and the workshop, a responsive footer with an artwork-rights/attribution note and direct `mailto:simonslutskin@mail.ru` contact button, and a modest global/interface type-size increase. Build and tests passed.
- On 2026-12-09, after confirming the operator is a private individual in Israel and the gallery is display/contact-only, added a `/legal` information page and footer link. It describes email contact, Netlify/Supabase/Google Fonts, the protected artist workshop session, and artwork rights. It is explicitly a general summary and calls for local legal review; it is not a compliance guarantee.
- On 2026-12-09, refined the header navigation into clear active-state buttons for the author's and external galleries, expanded the footer with a generic rights/contact statement and direct email button, and increased the base/interface text sizes while preserving heading hierarchy. The current footer text is informational, not a jurisdiction-specific privacy/legal policy; the owner operates for Russian and Israeli audiences, and formal legal details remain to be confirmed.

## Deployment/security reminder

- Netlify automatically builds the frontend after a GitHub push.
- Supabase Edge Functions deploy separately.
- Never add Supabase server-side keys, admin username, or password to Git, Netlify frontend settings, or this context file.
