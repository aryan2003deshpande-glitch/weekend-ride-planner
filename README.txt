WEEKEND RIDE PLANNER – PUNE / MUTHA

Files:
- index.html: complete responsive app
- manifest.json: install metadata
- sw.js: app-shell offline cache
- icon.svg: app icon
- ride-hero.webp: cinematic motorcycle and Western Ghats hero background

How to use:
1. Open index.html in a browser for a quick local preview (some browsers restrict PWA installation from file://).
2. To install as a PWA on Android, host this folder on an HTTPS static host (for example GitHub Pages or Netlify), open its URL in Chrome, then choose Install app / Add to Home screen.
3. Open it once online so the service worker caches the app shell. Expenses and checklist state are saved locally on that device.

Offline limitations:
- The itinerary, checklist, app interface and expense calculator work offline after first load.
- Google Maps links, live traffic, online map tiles, live rerouting and current business hours require connectivity.
- Download the relevant offline map area separately in Google Maps. This app does not bundle an offline road graph or turn-by-turn routing engine.

Accuracy notes:
- Chandani Chowk -> Cycling Sunrise Point, Mutha was route-calculated at approximately 19.4 km / 37 minutes by car; duration excludes stops.
- The remainder of the old itinerary is preserved as a working plan from the earlier screenshots. Stop pins and later route legs have not all been independently verified; Google Maps search links are provided where exact pins were not supplied.
- Breakfast/lunch opening hours are not asserted. Confirm before departure.
- Schedule is a planning target from the original itinerary, not a live ETA guarantee.

Update note: This refreshed package changes the service-worker cache version to v2 so updated assets can replace the previously cached app shell after the updated files are published.


PROFESSIONAL VISUAL UPDATE
The app now includes three locally bundled, AI-generated scenic motorcycle-tour images. The hero and photo strip work offline after the updated app shell is cached. The motorcycles are illustrative: the first is styled as a classic retro 350 roadster and the second as a modern TVS-like street/scrambler bike; the second bike's exact model is not confirmed.

PUBLISHING AN UPDATE
Upload and commit every file in this folder to the ROOT of the existing weekend-ride-planner GitHub repository, replacing files with the same names. Keep the existing README.md. GitHub Pages will publish the update at the same URL. On phones, close and reopen the installed app while online; if an older cached version remains, refresh once or clear that site's cached data.
