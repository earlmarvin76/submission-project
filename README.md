# Wakanda

## Project purpose and target audience

Wakanda is a three-page responsive holiday destination explorer that helps users discover destinations, compare travel information and build a personal wishlist. The project targets leisure travellers who want a clear overview of destinations before planning a trip.

Users can explore holiday ideas, view curated attraction suggestions and save featured destinations for later. Without an API key, they can open worldwide city and nearby-place searches in Google Maps. A Google API key also enables those searches inside the site.

The page provides:

- separate Home, Destinations and Wishlist pages
- destination category filtering
- text search of featured destinations and optional Google Places worldwide search
- destination cards and curated attraction ideas
- a destination detail modal
- a persistent wishlist using browser local storage
- Leaflet/OpenStreetMap demo map mode
- optional Google Maps and Places integration
- no-key Google Maps links for cities, attractions, accommodation and restaurants
- nearby attractions, accommodation and restaurants with Google Places
- a clearly labelled external travel-provider link

## User stories

The following stories describe user goals, interactions and measurable acceptance criteria.

### US1: Browse destinations by holiday style

**As a traveller,** I want to filter destinations by category so that I can quickly find the holiday style that interests me.

- The All, Beaches, Mountains, Cities, Cultural and Adventure filters are available.
- Selecting a category displays only matching destinations.
- The active category is visually identified.
- The result count updates to match the filtered set.
- Selecting All restores the complete curated destination set.

### US2: Search for matching places

**As a trip planner,** I want to search by destination name or country so that I can locate a place without manually reading every card.

- Results filter as text is entered; Explore displays the matching results.
- Matching is not case-sensitive.
- Name, country and category text can contribute to a match.
- Search and category filters work together.
- An unmatched search shows an empty-state message and reset action.
- Reset clears the search and category filters and confirms the reset.
- With Google Maps and Places enabled, Search worldwide returns Google Places matches to select.
- Without a key, enter any city and open its map or nearby searches in Google Maps.

### US3: Compare practical destination information

**As a traveller comparing options,** I want to view destination details and nearby attractions so that I can investigate my options.

- Every card shows a destination name, location and summary.
- The Explore action opens the selected destination in a detail modal.
- The modal lists curated attraction ideas where available. Weather, budget, ratings and travel times are not verified and are not presented as current facts.
- Closing the modal returns the user to the same page and scroll position.

### US4: Save destinations for later

**As a user planning several trips,** I want to save destinations to a wishlist so that I can reopen a personal shortlist after navigating or refreshing.

- The heart action adds or removes the selected destination.
- The wishlist badge displays the current saved count.
- Saved destinations appear on the Wishlist page.
- Remove and clear actions update the page and badge immediately.
- Wishlist data persists in browser `localStorage` after a refresh.
- New Google Places search results cannot be saved to the wishlist; only curated destinations can be saved.

### US5: Explore destinations on a map

**As a traveller,** I want to see destinations on an interactive map so that I can understand their location and focus on a selected place.

- The Destinations page loads a demo map without a Google API key.
- Demo mode uses Leaflet and OpenStreetMap.
- Curated destinations appear as markers.
- A card's map action focuses and scrolls to the relevant location.
- A marker or popup provides access to destination details.
- Google Maps mode does not reset wishlist or filtering state.
- With Google Places enabled, select View on Map, choose attractions, accommodation or restaurants, and select Find to show results within 5 km as numbered markers and a list.
- Without a key, selecting a featured destination exposes links to nearby searches in Google Maps, which opens separately.
- Search results are subject to Google Places availability and coverage; empty and failed searches are reported.

### US6: Use the site on any device

**As a mobile visitor,** I want responsive navigation, cards and map behaviour so that I can complete the same tasks without overlap or clipping.

- Desktop navigation presents all three pages and actions clearly.
- Navigation collapses behind a menu control at mobile widths.
- Destination cards stack or use a practical mobile grid.
- Search and category controls remain usable at narrow widths.
- The map becomes a normal in-page panel instead of remaining sticky.
- Modals and offcanvas panels remain accessible within narrow viewports.

## Features

### Existing features

- Responsive Bootstrap 5 navigation and layout
- Custom CSS design with mobile, tablet and landscape media queries
- Demo map powered by Leaflet and OpenStreetMap
- Optional Google Maps JavaScript API and Places integration
- Curated destination dataset
- Category filters and live search filtering
- Destination detail modal
- Google Places nearby search and external TUI holiday link (not sponsored or affiliated)
- Wishlist with add, remove and clear actions
- Browser local-storage persistence
- Loading, empty-result and toast feedback states

### Features for future implementation

- persistent wishlist storage through a backend
- live hotel, flight and activity booking links
- server-side API-key management
- user accounts and shared wishlists
- automated destination data refresh
- accessibility and performance monitoring

## UX design

### Design choices

The design uses a focused travel-agency visual identity rather than decorative elements that do not support an action.

- **Typography:** Playfair Display gives headings a clear editorial identity, while Plus Jakarta Sans keeps interface labels and descriptions readable. The type hierarchy prioritises page title, destination name and supporting travel data.
- **Colour:** Deep teal and navy provide trust and navigation contrast; coral and sunset accents identify primary actions and saved/favourite states. Sand and off-white keep content areas calm and separated.
- **Hierarchy:** The Home page introduces the purpose and featured destinations, the Destinations page presents search, filtering, cards and the map, and the Wishlist page focuses on saved places.
- **Spacing:** Bootstrap spacing utilities and consistent card, modal and panel radius values create predictable grouping without excessive ornament.
- **Navigation:** One shared navigation component provides direct access to Home, Destinations and Wishlist. Duplicate links or actions are avoided where the same destination already has a dedicated page.
- **Generic content:** Labels and copy describe the actual travel functionality. Decorative text and unrelated AI-generated filler are not used.
- **Original assets:** Wireframes and browser-captured mockups are linked below. The same screenshot files serve both testing evidence and mockup previews.

### Wireframes

Original, scalable wireframes are available in [docs/wireframes](docs/wireframes/):

- [Annotated desktop overview](docs/wireframes/desktop-overview.svg)
- [Annotated mobile overview](docs/wireframes/mobile-overview.svg)
- [Desktop Home](docs/wireframes/desktop-home.svg)
- [Desktop Destinations](docs/wireframes/desktop-destinations.svg)
- [Desktop Wishlist](docs/wireframes/desktop-wishlist.svg)
- [Mobile Home](docs/wireframes/mobile-home.svg)
- [Mobile Destinations](docs/wireframes/mobile-destinations.svg)
- [Mobile Wishlist](docs/wireframes/mobile-wishlist.svg)

The labeled wireframes show shared navigation, page hierarchy, search and filter controls, no-key map links, responsive map placement and saved-place states. Open the SVG files for full-size views.

### Mockups

The mockups are verified browser captures of the implemented design. They are stored once in [docs/testing/screenshots](docs/testing/screenshots/) to avoid duplicate image files:

- [Desktop Home](docs/testing/screenshots/desktop-index.png)
- [Desktop Destinations](docs/testing/screenshots/desktop-destinations.png)
- [Desktop Wishlist](docs/testing/screenshots/desktop-wishlist.png)
- [Mobile Home](docs/testing/screenshots/mobile-index.png)
- [Mobile Destinations](docs/testing/screenshots/mobile-destinations.png)
- [Mobile Wishlist](docs/testing/screenshots/mobile-wishlist.png)
- [Destination search results](docs/testing/screenshots/desktop-search-category-success.png)
- [Empty search state](docs/testing/screenshots/desktop-search-empty-success.png)
- [Wishlist interaction state](docs/testing/screenshots/desktop-wishlist-success.png)

Open the [Wakanda design gallery](docs/design-gallery.html) to browse the wireframes and these mockups, or view the live implementation in its embedded iframe. Existing screenshots and validation evidence were captured before the Wakanda rename and nearby-search updates; they document an earlier version.

The gallery also annotates three captured interaction states: [empty search](docs/testing/screenshots/state-empty-search.png), [destination details](docs/testing/screenshots/state-destination-modal.png), and [saved wishlist drawer](docs/testing/screenshots/state-wishlist-drawer.png). The numbered callouts and their explanations appear in the gallery, while the linked PNGs remain unmodified browser captures.

## Duplication and navigation review

The original single-page structure has been divided into three purpose-led pages:

- **Home:** introduces the service and shows featured destinations.
- **Destinations:** owns searching, category filtering, destination cards and the interactive map.
- **Wishlist:** owns the persisted saved-destination collection.

Repeated navigation destinations now lead to one clearly named page instead of presenting multiple links that perform the same action. The destination detail modal and wishlist offcanvas are intentionally shared across pages because they display the same state and data rather than duplicating page-specific functionality.

## GitHub organisation

The repository organizes files by responsibility:

- HTML pages are stored at the repository root for direct GitHub Pages compatibility.
- Global visual rules are stored in `assets/css/style.css`.
- Shared UI markup is maintained in `assets/js/shared-ui.js`; page interactions are in `assets/js/script.js`.
- Static images are grouped in `assets/images/`.
- Wireframes, validation results and testing screenshots are stored under `docs/`.
- `.gitignore` excludes local environment, dependency, editor and generated-cache files.

Any future JavaScript modules should be separated by feature, such as destination data, wishlist storage, map initialisation and modal UI, rather than placing unrelated behaviour in one large file.

### Colour and typography

The design uses a travel-inspired palette:

- primary teal: `#0F4C5C`
- primary navy: `#1B4965`
- coral: `#E36414`
- sunset: `#FF6B6B`
- sand: `#FAF3DD`
- off-white: `#F8F9FA`

Typography uses Playfair Display for headings and Plus Jakarta Sans for body content. Both fonts are loaded from Google Fonts.

### Responsive layout decisions

Media queries cover:

- desktop layouts above `991.98px`
- tablets and laptops up to `991.98px`
- small tablets and large phones up to `767.98px`
- mobile phones up to `575.98px`
- short landscape screens up to `600px` in height

On narrow screens, the map becomes a normal in-page panel rather than sticky, the hero padding is reduced, card images are resized, and navigation text is simplified.

## Iframes

The [design gallery](docs/design-gallery.html) contains one iframe embedding the live Home page. It has a descriptive title and lazy loading.

The destination map itself is not an iframe. It uses Leaflet and OpenStreetMap JavaScript assets by default; Google Maps is loaded through its JavaScript SDK when a valid API key is entered.

## Functionality and simulated features

### Wishlist and local storage

The wishlist is a front-end demonstration using the `wanderlust_wishlist` browser `localStorage` key. Adding or removing a destination updates the badge, cards and drawer immediately, and the saved IDs and destination objects remain available after a page refresh.

This is simulated data persistence rather than account-based storage. It is not synchronised between browsers or devices and must not be presented as a backend database. A future implementation should store authenticated users' wishlists on a server.

### Map functionality

Leaflet and OpenStreetMap operate as the working demo map with featured destinations. Google Maps and Places API (New) are optional integrations activated by a browser-local API key. On the Destinations page, use Search worldwide for Google results, or choose a destination, select View on Map and use the nearby controls. Google results are not stored in the wishlist; place information may be incomplete or out of date. Map data remains subject to each provider's terms and availability.

No-key Google Maps links open a separate site or app rather than displaying results on Wakanda's map. Searches are performed by Google and are subject to its availability and privacy policy.

The detail modal links to TUI's general holiday-destination page. This is not a sponsorship, affiliate link, destination-specific quote or booking; check the provider's current availability, prices and terms.

### Confirmation messages

Wishlist save, removal and clear actions display simulated toast feedback. These messages confirm the local browser action only; they do not confirm a booking, payment or server-side reservation.

Google Maps activation and invalid-key feedback are also status messages. No trip booking, hotel reservation or external purchase is simulated or processed.

## Browser testing

Run the browser capture and interaction smoke tests with:

```bash
npm run test:browser
```

The runner captures Home, Destinations, Wishlist and 404 pages at desktop and mobile viewports. It also exercises category filtering, an empty search, and saving a destination. Captures are stored once in [docs/testing/screenshots](docs/testing/screenshots/) and reused as the mockup previews linked above.

For the nearby and worldwide search checks, serve the repository locally and run `node docs/testing/places-browser-tests.js` (set `BASE_URL` if the server is not at `http://127.0.0.1:4173`). The tests mock Google Places; they do not prove a real key or Google Cloud configuration works.

This is not a full manual, accessibility or Google Maps API test. Those checks still require separate review and, for Google Maps, a valid restricted API key.

## Accessibility testing

Accessibility testing should cover both automated checks and manual browser review:

- semantic HTML landmarks, headings and lists
- descriptive image alternative text
- form and modal labels
- keyboard access to navigation, filters, buttons and modal controls
- visible focus states
- sufficient text and control colour contrast
- reduced dependence on colour alone for active and saved states
- modal and offcanvas focus behaviour
- responsive text and control sizing
- screen-reader announcements for toast and status messages

The result table should record the tool used, tested page or component, browser, issue, severity, fix and retest status. Automated accessibility checks are a starting point and do not replace keyboard and screen-reader testing.

## JavaScript linting

Run the configured ESLint checks with:

```bash
npm run lint
```

The lint script checks `assets/js/script.js` and `docs/testing/run-browser-tests.js`.

## Bugs found during testing and fixes

Document each bug using a consistent format:

| Bug | Cause | Fix | Retest result |
| --- | --- | --- | --- |
| Example: mobile filter bar overlaps navigation | The sticky filter used a desktop-only offset | Added breakpoints for tablet and mobile navbar heights | Pending |

Remove the example row and replace it with real findings. Do not report a fix as completed until it has been retested.

## 404 testing

On 19 December 2026, the deployed URL `https://earlmarvin76.github.io/submission-project/this-page-does-not-exist.html` returned HTTP 404 and displayed the custom [404.html](404.html) page. Captures: [desktop](docs/testing/screenshots/desktop-404-live.png) and [mobile](docs/testing/screenshots/mobile-404-live.png).

## Browser test screenshots

The browser runner writes its current desktop, mobile and interaction captures to [docs/testing/screenshots](docs/testing/screenshots/). The [design gallery](docs/design-gallery.html) references those same files rather than maintaining a second set of identical mockup images.

## W3C HTML validation

The [W3C Nu HTML Checker](https://validator.w3.org/nu/) checked the deployed pages on 19 December 2026. Original JSON responses:

| Page | Errors | Warnings | Evidence |
| --- | ---: | ---: | --- |
| Home | 0 | 0 | [HTML response](docs/validation/html-home.json) |
| Destinations | 0 | 1 | [HTML response](docs/validation/html-destinations.json) |
| Wishlist | 0 | 1 | [HTML response](docs/validation/html-wishlist.json) |
| 404 | 0 | 0 | [HTML response](docs/validation/html-404.json) |

Both warnings report an initially empty destination-modal heading, which is populated by JavaScript when a destination opens. These results validate the published HTML, not dynamically generated markup.

## W3C CSS validation

The [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/) checked the deployed [stylesheet](https://earlmarvin76.github.io/submission-project/assets/css/style.css) on 19 December 2026: **0 errors and 7 warnings**. Four warnings concern CSS variables that cannot be statically checked; three concern WebKit vendor extensions. The complete [JSON response](docs/validation/css-style.json) records the source lines and messages.

## JavaScript testing with Jest

The isolated destination utilities are tested in [wanderlust-utils.test.js](assets/js/wanderlust-utils.test.js). The current suite has eight passing tests.

Run the tests:

```bash
npm test
```

Run with coverage:

```bash
npm run test:coverage
```

## Responsiveness testing

Review the following sizes:

- 320px mobile width
- 375px mobile width
- 768px tablet width
- 992px tablet/laptop boundary
- 1280px desktop width
- 1920px wide desktop width
- short landscape viewport

The existing browser captures cover 1440x900 desktop and 375x812 mobile. New 768x1024 tablet captures show [Home](docs/testing/screenshots/tablet-index.png), [Destinations](docs/testing/screenshots/tablet-destinations.png), and [Wishlist](docs/testing/screenshots/tablet-wishlist.png). These screenshots document appearance, not a complete accessibility or cross-browser audit; the other listed sizes remain additional review targets.

## Deployment

### Live website

The site is published on GitHub Pages:

```text
https://earlmarvin76.github.io/submission-project/
```

### GitHub Pages instructions

1. Push the project to the `main` branch.
2. Open the repository on GitHub.
3. Select **Settings**.
4. Select **Pages**.
5. Choose `Deploy from a branch`.
6. Select `main` and the root folder.
7. Save and wait for GitHub Pages to publish the site.

### Local setup

```bash
cd submission-project
python3 -m http.server 8000
```

Open:

```text
http://localhost:8000
```

## Google Maps API key

The project does not contain a Google Maps API key. Demo mode uses Leaflet and OpenStreetMap.

To enable Google Maps:

1. Create or select a Google Cloud project.
2. Enable Maps JavaScript API and Places API (New), and configure billing.
3. Create a browser API key.
4. Restrict it to the required APIs and website domains.
5. Enter the key in the application's settings modal.

The key is stored in local storage only for this demo. Restrict browser keys by HTTP referrer and API; they are visible to users and must not be treated as secrets. Google requests may incur charges. A real-key integration test and review of Google's terms are required before production.

## Technologies

- HTML5
- CSS3
- JavaScript
- jQuery 3.7.1
- Bootstrap 5.3.2
- Bootstrap Icons
- Leaflet 1.9.4
- OpenStreetMap
- Google Maps JavaScript API and Places API
- Jest for utility unit tests
- W3C Nu HTML Checker
- W3C CSS Validator
- GitHub Pages

## Project structure

```text
submission-project/
├── .eslintrc.json
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
├── index.html
├── destinations.html
├── wishlist.html
├── 404.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── script.js
│   │   ├── shared-ui.js
│   │   ├── wanderlust-utils.js
│   │   └── wanderlust-utils.test.js
│   └── images/
│       └── wanderlust-mark.svg
└── docs/
    ├── design-gallery.html
    ├── wireframes/          # Desktop and mobile SVG wireframes
    ├── testing/
    │   ├── run-browser-tests.js
    │   └── screenshots/
    └── validation/          # W3C validation evidence
```

## Repository

- Repository: [earlmarvin76/submission-project](https://github.com/earlmarvin76/submission-project)
- Live site: [Wakanda on GitHub Pages](https://earlmarvin76.github.io/submission-project/)

## Credits

- Bootstrap: https://getbootstrap.com/
- Bootstrap Icons: https://icons.getbootstrap.com/
- jQuery: https://jquery.com/
- Leaflet: https://leafletjs.com/
- OpenStreetMap: https://www.openstreetmap.org/
- Google Maps Platform: https://developers.google.com/maps
- Google Fonts: https://fonts.google.com/
- Unsplash destination imagery: https://unsplash.com/

This README structure follows the evidence-based documentation approach used by the swimming-club project, adapted for Wakanda.

## AI-assisted development and testing reflection

GitHub Copilot was used as an experimental development and fault-finding assistant for this project. It supported tasks such as:

- identifying repeated markup and duplicate HTML attributes
- suggesting responsive CSS media-query rules
- drafting test plans and README documentation
- proposing troubleshooting steps for maps, Git and browser testing

Copilot was used as a tool for ideas and investigation, not as an unquestionable source of truth. I reviewed, tested and adapted the suggested changes before they were accepted.

This experiment helped me understand that AI-generated code and documentation may contain generic patterns, unnecessary suggestions or changes that do not match the exact project requirements. AI can quickly produce an initial solution, but it cannot fully be trusted without human review.

In particular, the project files and browser behaviour needed to be checked directly because generic AI responses may:

- assume that dependencies or tools are already configured
- repeat or duplicate markup
- describe testing evidence that has not actually been produced
- overlook project-specific structure or broken links
- provide plausible explanations that require verification

The completed work was therefore assessed through repository checks, direct code review and manual or automated testing where available. AI did not replace the requirement to validate HTML and CSS, test JavaScript behaviour, capture real screenshots and confirm deployment results.

The main lesson was to use AI to accelerate analysis and draft work while retaining responsibility for correctness, accuracy, user experience and evidence.

## Reflection

### What went well

- The project has a clear separation between HTML, CSS and JavaScript
- Demo map mode works without a paid Google API key
- The responsive layout uses Bootstrap and custom CSS breakpoints
- The wishlist and filter interactions provide a complete front-end experience

### Challenges

- Managing two map providers while preserving demo-mode fallback
- Keeping dynamic JavaScript output consistent with external CSS
- Testing map providers and third-party API behaviour across environments

### What I would improve

- resolve the two HTML empty-heading warnings
- extend responsive and accessibility testing to additional browsers and viewport sizes
- improve API-key security for production
