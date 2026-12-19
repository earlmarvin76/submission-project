# WanderLust Travel Explorer

## Project purpose and target audience

WanderLust is a three-page responsive holiday destination explorer that helps users discover destinations, compare travel information and build a personal wishlist. The project targets leisure travellers who want a clear overview of destinations before planning a trip.

The purpose is immediately visible in the page title, navigation and hero: users can find holiday ideas, open destination details and save them for later. The destination cards and matching/filtering tools are relevant to the audience because they reduce decision-making time and present budgets, weather, ratings and attractions in a consistent format.

The page provides:

- separate Home, Destinations and Wishlist pages
- destination category filtering
- text search and autocomplete suggestions
- destination cards with ratings, budgets, weather and attractions
- a destination detail modal
- a persistent wishlist using browser local storage
- Leaflet/OpenStreetMap demo map mode
- optional Google Maps and Places integration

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

- Search text is applied through the Explore control.
- Matching is not case-sensitive.
- Name, country and category text can contribute to a match.
- Search and category filters work together.
- An unmatched search shows an empty-state message and reset action.

### US3: Compare practical destination information

**As a traveller comparing options,** I want to view ratings, budgets, weather and attractions so that I can make a more informed decision.

- Every card shows destination name, country, rating, budget and summary.
- The Explore action opens the selected destination in a detail modal.
- The modal shows best time to visit, average weather, budget and attraction highlights.
- Closing the modal returns the user to the same page and scroll position.

### US4: Save destinations for later

**As a user planning several trips,** I want to save destinations to a wishlist so that I can reopen a personal shortlist after navigating or refreshing.

- The heart action adds or removes the selected destination.
- The wishlist badge displays the current saved count.
- Saved destinations appear on the Wishlist page.
- Remove and clear actions update the page and badge immediately.
- Wishlist data persists in browser `localStorage` after a refresh.

### US5: Explore destinations on a map

**As a traveller,** I want to see destinations on an interactive map so that I can understand their location and focus on a selected place.

- The Destinations page loads a demo map without a Google API key.
- Demo mode uses Leaflet and OpenStreetMap.
- Curated destinations appear as markers.
- A card's map action focuses and scrolls to the relevant location.
- A marker or popup provides access to destination details.
- Google Maps mode does not reset wishlist or filtering state.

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
- **Original assets:** Original wireframes and implemented-page mock-ups are stored in `docs/wireframes/` and `docs/mockups/` and linked below.

### Wireframes

Original, scalable wireframes are available in [docs/wireframes](docs/wireframes/):

- [Desktop Home](docs/wireframes/desktop-home.svg)
- [Desktop Destinations](docs/wireframes/desktop-destinations.svg)
- [Desktop Wishlist](docs/wireframes/desktop-wishlist.svg)
- [Mobile Home](docs/wireframes/mobile-home.svg)
- [Mobile Destinations](docs/wireframes/mobile-destinations.svg)
- [Mobile Wishlist](docs/wireframes/mobile-wishlist.svg)

The wireframes establish the shared navigation, page hierarchy, search and filter controls, destination-card areas, responsive map placement and saved-place collection.

### Mockups

The mockups are verified browser captures of the implemented design, stored in [docs/mockups](docs/mockups/):

- [Desktop Home](docs/mockups/desktop-home.png)
- [Desktop Destinations](docs/mockups/desktop-destinations.png)
- [Desktop Wishlist](docs/mockups/desktop-wishlist.png)
- [Mobile Home](docs/mockups/mobile-home.png)
- [Mobile Destinations](docs/mockups/mobile-destinations.png)
- [Mobile Wishlist](docs/mockups/mobile-wishlist.png)
- [Destination search results](docs/mockups/desktop-search-results.png)
- [Empty search state](docs/mockups/desktop-empty-search.png)
- [Wishlist interaction state](docs/mockups/desktop-wishlist-state.png)

Additional interaction states are retained in [docs/testing/screenshots](docs/testing/screenshots), including category filtering, empty search results, wishlist success, 404 pages and responsive variants.

Open the [WanderLust design gallery](docs/design-gallery.html) to browse every wireframe and mockup, or view the live implementation in a page-embedded iframe.

## Duplication and navigation review

The original single-page structure has been divided into three purpose-led pages:

- **Home:** introduces the service and shows featured destinations.
- **Destinations:** owns searching, category filtering, destination cards and the interactive map.
- **Wishlist:** owns the persisted saved-destination collection.

Repeated navigation destinations now lead to one clearly named page instead of presenting multiple links that perform the same action. The destination detail modal and wishlist offcanvas are intentionally shared across pages because they display the same state and data rather than duplicating page-specific functionality.

## GitHub organisation

The repository separates files by responsibility:

- HTML pages are stored at the repository root for direct GitHub Pages compatibility.
- Global visual rules are stored in `assets/css/style.css`.
- Shared interactive functionality is stored in `assets/js/script.js`.
- Static images are grouped in `assets/images/`.
- Wireframes, mock-ups, validation results and testing screenshots are stored under `docs/`.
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

The [design gallery](docs/design-gallery.html) embeds the deployed WanderLust Home page in an iframe with a descriptive title and lazy loading. The embedded implementation is the live GitHub Pages URL:

```html
<iframe
    src="https://earlmarvin76.github.io/submission-project/index.html"
    title="Live WanderLust Home page"
    loading="lazy">
</iframe>
```

The destination map itself is not an iframe. It uses Leaflet and OpenStreetMap JavaScript assets by default; Google Maps is loaded through its JavaScript SDK when a valid API key is entered.

## Functionality and simulated features

### Wishlist and local storage

The wishlist is a front-end demonstration using the `wanderlust_wishlist` browser `localStorage` key. Adding or removing a destination updates the badge, cards and drawer immediately, and the saved IDs and destination objects remain available after a page refresh.

This is simulated data persistence rather than account-based storage. It is not synchronised between browsers or devices and must not be presented as a backend database. A future implementation should store authenticated users' wishlists on a server.

### Map functionality

Leaflet and OpenStreetMap operate as the working demo map. Google Maps and Places are optional integrations activated by a browser-local API key. Entering, saving or clearing a key changes the map mode immediately, but the key is not a backend-managed secret and is not suitable for production without restrictions and secure server configuration.

### Confirmation messages

Wishlist save, removal and clear actions display simulated toast feedback. These messages confirm the local browser action only; they do not confirm a booking, payment or server-side reservation.

Google Maps activation and invalid-key feedback are also status messages. No trip booking, hotel reservation or external purchase is simulated or processed.

## Manual testing

| Test area | Test performed | Expected result | Actual result | Pass/Fail |
| --- | --- | --- | --- | --- |
| Page load | Open the local or deployed site | The page renders without console exceptions | Pending browser review | Pending |
| Category filter | Select each category | Matching destination cards are displayed | Pending browser review | Pending |
| Search | Enter known destination text | Matching cards and result count update | Pending browser review | Pending |
| Empty search | Search for no matches | Empty-state message appears | Pending browser review | Pending |
| Detail modal | Select a destination details button | The correct destination data appears | Pending browser review | Pending |
| Wishlist | Add and remove destinations | Badge and drawer update; state persists | Pending browser review | Pending |
| Demo map | Start without a Google API key | Leaflet and OpenStreetMap load | Pending browser review | Pending |
| Google map | Enter a valid Google API key | Google Maps and Places activate | Pending browser review | Pending |
| Invalid key | Enter an invalid key | Application returns to demo mode with feedback | Pending browser review | Pending |
| Responsiveness | Review desktop, tablet and mobile widths | Layouts remain readable without overlap | Pending browser review | Pending |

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

JavaScript should be linted before final submission. A suitable setup is ESLint with environment globals for browser and jQuery:

```bash
npm install --save-dev eslint
npx eslint assets/js/script.js
```

Record both failed lint output before correction and successful lint output after correction. Screenshots or terminal text should be stored in `docs/testing/screenshots/`.

> JavaScript linting is planned but not yet configured or executed. There is currently no lint configuration or passing lint result to claim.

## Bugs found during testing and fixes

Document each bug using a consistent format:

| Bug | Cause | Fix | Retest result |
| --- | --- | --- | --- |
| Example: mobile filter bar overlaps navigation | The sticky filter used a desktop-only offset | Added breakpoints for tablet and mobile navbar heights | Pending |

Remove the example row and replace it with real findings. Do not report a fix as completed until it has been retested.

## 404 testing

Test the deployed 404 path in the browser, for example:

```text
https://earlmarvin76.github.io/submission-project/this-page-does-not-exist
```

For GitHub Pages, also verify the repository's custom `404.html` behaviour if the 404 page is added.

Evidence to record:

1. Navigate to a deliberately invalid URL.
2. Confirm whether GitHub Pages or the browser shows a 404 response.
3. Capture a full-page screenshot.
4. Save it in [docs/testing/screenshots](docs/testing/screenshots/).
5. Record the URL and result below.

The project includes a custom `404.html` page matching the WanderLust navigation, colours and footer. It provides a link back to the Home page.

> 404 implementation is complete, but deployment testing and the 404 screenshot remain pending.

## Failed and successful test screenshots

Testing screenshots will be stored in [docs/testing/screenshots](docs/testing/screenshots/). The evidence set should include:

- desktop initial view
- mobile initial view
- successful search result
- empty search result
- successful wishlist action
- detail modal
- successful demo map load
- successful Google Maps mode where permitted
- responsive tablet view
- 404 or not-found view
- failed test capture showing the original failure
- corrected test capture showing the successful result

Suggested filenames:

```text
docs/testing/screenshots/desktop-home.png
docs/testing/screenshots/mobile-home.png
docs/testing/screenshots/search-success.png
docs/testing/screenshots/search-failure.png
docs/testing/screenshots/wishlist-success.png
docs/testing/screenshots/modal-success.png
docs/testing/screenshots/demo-map-success.png
docs/testing/screenshots/404-test.png
docs/testing/screenshots/failed-test-before-fix.png
docs/testing/screenshots/successful-test-after-fix.png
```

## W3C HTML validation

Validate the deployed page with the [W3C Nu HTML Checker](https://validator.w3.org/nu/).

- Tested URL: pending deployment URL
- Result: pending
- Evidence: pending

Capture the validator result and save it as:

```text
docs/validation/html-validation.png
```

If validation returns errors, keep a screenshot of the failed result, fix the markup and rerun the validator. Add both the before-fix and after-fix evidence.

## W3C CSS validation

Validate [assets/css/style.css](assets/css/style.css) with the [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/).

- Tested URL: pending deployed stylesheet URL
- Result: pending
- Evidence: pending

Capture the validator result and save it as:

```text
docs/validation/css-validation.png
```

Record CSS warnings separately from errors. A warning is not automatically a pass or a failure.

## JavaScript testing with Jest

The JavaScript is currently loaded as a browser script and depends on jQuery, Bootstrap and Leaflet. Jest tests should be added for logic that can be isolated from browser globals.

Install the test dependencies:

```bash
npm init -y
npm install --save-dev jest jest-environment-jsdom
```

Add this script to `package.json`:

```json
"scripts": {
  "test": "jest"
}
```

Recommended test cases:

1. Search filtering returns the expected destination.
2. Unknown category or search text returns no destinations.
3. Wishlist add operation adds an ID once.
4. Wishlist remove operation removes the selected ID.
5. localStorage restores a saved wishlist.
6. Demo mode activates Leaflet when no API key exists.
7. Invalid API key state clears and reverts to demo mode.
8. Wishlist count matches stored destination count.
9. Toast helper displays the supplied message.
10. Responsive DOM classes do not break expected initial state.

Run the suite:

```bash
npm test
```

Run the suite with coverage:

```bash
npm test -- --coverage
```

Jest evidence should include:

- failing test run before the fix
- passing test run after the fix
- terminal output screenshots
- coverage summary where available

These captures should be stored in [docs/testing/screenshots](docs/testing/screenshots/).

> Jest is documented but not yet configured or executed in this repository. No passing or failing Jest result should be claimed until `package.json`, test files and terminal output exist.

## Responsiveness testing

Review the following sizes:

- 320px mobile width
- 375px mobile width
- 768px tablet width
- 992px tablet/laptop boundary
- 1280px desktop width
- 1920px wide desktop width
- short landscape viewport

Capture each result and add the screenshot filename, viewport size and pass/fail outcome to the testing table.

## Deployment

### Live website

Pending GitHub Pages deployment:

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
2. Enable Maps JavaScript API and Places API.
3. Create a browser API key.
4. Restrict it to the required APIs and website domains.
5. Enter the key in the application's settings modal.

The key is stored in local storage only for this demo. Production deployments should use secure backend key management and appropriate restrictions.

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
- Jest for future JavaScript unit testing
- W3C Nu HTML Checker
- W3C CSS Validator
- GitHub Pages

## Project structure

```text
submission-project/
├── index.html
├── destinations.html
├── wishlist.html
├── 404.html
├── README.md
├── .gitignore
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
└── docs/
    ├── design-gallery.html
    ├── wireframes/          # Desktop and mobile SVG wireframes
    ├── mockups/             # Desktop/mobile and interaction-state PNGs
    ├── testing/
    │   └── screenshots/
    └── validation/
```

## Repository

- Repository: [earlmarvin76/submission-project](https://github.com/earlmarvin76/submission-project)
- Live site: [WanderLust on GitHub Pages](https://earlmarvin76.github.io/submission-project/)

## Credits

- Bootstrap: https://getbootstrap.com/
- Bootstrap Icons: https://icons.getbootstrap.com/
- jQuery: https://jquery.com/
- Leaflet: https://leafletjs.com/
- OpenStreetMap: https://www.openstreetmap.org/
- Google Maps Platform: https://developers.google.com/maps
- Google Fonts: https://fonts.google.com/
- Unsplash destination imagery: https://unsplash.com/

This README structure follows the evidence-based documentation approach used by the swimming-club project, adapted for WanderLust.

## AI-assisted development and testing reflection

GitHub Copilot was used as an experimental development and fault-finding assistant for this project. It supported tasks such as:

- separating HTML, CSS and JavaScript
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

- add more annotated interaction-state mockups
- add final W3C HTML and CSS evidence
- add 404 and responsive screenshots
- improve API-key security for production
