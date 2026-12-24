OFFBEAT TRAILS — FRIENDS PREVIEW (PUNE & MAHARASHTRA STARTER)

This package is based on the Chrome-tested Offbeat Trails preview supplied by the user. It retains the existing working interface, route planner, destination cards, personal Mulshi vault code, and encrypted vault payload. It adds the user's updated seven-panel Mulshi collage, retains the separate Chandani Chowk photograph, adds locally stored scenic motorcycle imagery, and updates the service-worker cache version.

FEATURES IN THIS PREVIEW
- Discover, bike rides, trips, trekking, one-day picnics, personal Mulshi trip, route planner, and safety/sources sections.
- Existing catalogue: 11 ride/trip ideas, 25 trek entries, and 10 picnic ideas as represented in the original preview. This is a starter catalogue, not an exhaustive Maharashtra directory.
- User-entered origin or optional device location; directions open in Google Maps.
- Personal Mulshi itinerary protected by the existing client-side AES-GCM vault. This package preserves the original encrypted payload and vault code; the builder has not independently tested the passphrase unlock on the user's phone.
- Updated personal collage and user-supplied Chandani Chowk image included.
- Scenic motorcycle imagery stored locally and included in the PWA cache. The newly added scenic visuals are illustrative artwork, not documentary photographs of verified destinations or exact motorcycle models.

PUBLISHING TO THE EXISTING GITHUB PAGES REPOSITORY
1. Make/keep a backup of the repository before replacing files.
2. Extract this ZIP. The files are directly at the top level of the extracted folder.
3. In GitHub, open the repository's main branch and choose Add file > Upload files.
4. Select all files inside the extracted folder (not the ZIP and not the containing folder). Upload them to the repository root, alongside index.html.
5. Commit changes. Do not delete unrelated repository files.
6. After Pages deploys, close the old installed PWA and open the site online once so the updated service-worker cache activates. If old content persists, clear site data for this website and reload.

PUBLICATION & PRIVACY
- GitHub Pages serves a public website. The included Chandani Chowk photograph and Mulshi collage will be publicly accessible to anyone who can access the repository/site. Only publish them if you are comfortable with that.
- The encrypted vault payload is included, but client-side encryption is not account-based access control. Anyone with the passphrase can decrypt it. Avoid unlocking on shared or compromised devices.
- Do not put personal home addresses or secrets in public plaintext files.

LIMITATIONS / NOT CLAIMED AS VERIFIED
- This is a personal/friends preview, not a finished commercial or app-store release.
- No live AI chatbot/backend is included.
- No complete Maharashtra-wide directory, verified GPX trail geometry, live road closures, real-time business hours, permits, fees, or emergency service data are guaranteed.
- Some destination-card photographs in the existing catalogue load from third-party image hosts and may require internet access; their reuse/licensing should be checked before public commercial use.
- Google Maps links provide external navigation; this app is not a turn-by-turn offline navigation engine.
- The ZIP, HTML/JS syntax, local asset presence, and archive integrity were checked. A full real-device end-to-end test, vault unlock/persistence test, accessibility audit, and security assessment remain outstanding.
