# WanderLust Travel Explorer

## Project purpose and target audience

WanderLust is a responsive holiday destination explorer that helps users discover destinations, compare travel information and build a personal wishlist. The project targets leisure travellers who want a clear overview of destinations before planning a trip.

The page provides:

- destination category filtering
- text search and autocomplete suggestions
- destination cards with ratings, budgets, weather and attractions
- a destination detail modal
- a persistent wishlist using browser local storage
- Leaflet/OpenStreetMap demo map mode
- optional Google Maps and Places integration

## User stories

- As a traveller, I want to browse destinations by category so that I can find a suitable holiday style.
- As a traveller, I want to search for destinations so that I can quickly find a specific place.
- As a traveller, I want to view destination details so that I can compare weather, budget and attractions.
- As a traveller, I want to save destinations to a wishlist so that I can return to my favourites later.
- As a mobile user, I want the layout to adapt to my screen size so that cards and maps remain usable.
- As a user without a Google API key, I want an immediately usable map so that the main experience still works.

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

### Wireframes

Wireframe assets will be stored in [docs/wireframes](docs/wireframes/). The intended page structure is:

```text
Navigation
--------------------------------------------------
| Brand                         Map Settings | Wishlist |
--------------------------------------------------

Hero Search
--------------------------------------------------
| Page title and introduction                       |
| Destination search and explore controls           |
--------------------------------------------------

Category Filters
--------------------------------------------------
| All | Beaches | Mountains | Cities | Cultural | Adventure |
--------------------------------------------------

Main Content
--------------------------------------------------
| Destination cards             | Sticky map           |
| Destination cards             | OpenStreetMap or Google |
| Empty/loading states          | Map mode badge       |
--------------------------------------------------

Destination Modal
--------------------------------------------------
| Image | Rating | Location | Details | Attractions |
--------------------------------------------------

Wishlist Offcanvas | Toast | Footer
```

> No finished wireframe image is stored in the repository yet. Add the desktop and mobile wireframe exports to `docs/wireframes/` and replace this placeholder link with direct screenshots or SVG links.

### Mockups

Mockups will be stored in [docs/mockups](docs/mockups/). Final mockups should show desktop and mobile layouts for:

- default demo map mode
- search results
- destination detail modal
- wishlist drawer
- empty search state

> The mockup assets are pending. They must not be represented as finished evidence until the final designs are available.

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

The current implementation does not embed an iframe. The map is rendered with Leaflet using JavaScript and OpenStreetMap tiles; Google Maps is also loaded as a JavaScript SDK when a valid key is entered.

If an iframe is added in a future deployment, document the provider, purpose, URL, title attribute, loading behaviour and browser test result here.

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

> 404 screenshot pending: no capture has been added yet.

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
├── README.md
├── .gitignore
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
└── docs/
    ├── wireframes/
    ├── mockups/
    ├── testing/
    │   └── screenshots/
    └── validation/
```

## Repository

- Repository: [earlmarvin76/submission-project](https://github.com/earlmarvin76/submission-project)
- Live site: pending GitHub Pages publication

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

- complete and link real wireframe and mockup assets
- add Jest unit tests
- add automated browser tests
- add final W3C HTML and CSS evidence
- add 404 and responsive screenshots
- improve API-key security for production
