const assert = require("assert").strict;
const path = require("path");
const { chromium } = require("playwright");

const baseUrl = process.env.BASE_URL || "http://127.0.0.1:4173";
const assetsDir = process.env.BROWSER_TEST_ASSETS;
const assets = {
    "https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js": "jquery.js",
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js": "bootstrap.js",
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css": "bootstrap.css",
    "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js": "leaflet.js",
    "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css": "leaflet.css",
    "https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js": "cluster.js",
    "https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css": "cluster.css"
};

const googleMock = `
    (() => {
    window.__nearbyRequests = [];
    window.__mockMarkers = [];
    const location = { lat: () => 48.8566, lng: () => 2.3522 };
    class Place {
        static async searchByText(request) {
            window.__textRequest = request;
            return { places: [{ id: "paris", displayName: "Paris <img src=x onerror=alert(1)>",
                formattedAddress: "Paris, France", location }] };
        }
        static async searchNearby(request) {
            window.__nearbyRequests.push(request);
            if (window.__nearbyMode === "error") throw new Error("Quota exceeded");
            if (window.__nearbyMode === "empty") return { places: [] };
            if (window.__nearbyMode === "delayed") {
                return new Promise(resolve => { window.__finishNearby = resolve; });
            }
            return { places: [{ displayName: "Example <b>place</b>", formattedAddress: "A street", location }] };
        }
    }
    class Map {
        setCenter() {} setZoom() {} fitBounds() {} panTo() {}
    }
    class Marker {
        constructor(options) { this.options = options; window.__mockMarkers.push(this); }
        setMap(map) { this.map = map; }
        addListener() {}
    }
    class InfoWindow { setContent() {} open() {} }
    class LatLngBounds { extend() {} }
    window.google = { maps: { Map, Marker, InfoWindow, LatLngBounds,
        Animation: { DROP: 1 }, importLibrary: async () => ({ Place }) } };
    window.onGoogleMapsReady();
    })();
`;

(async () => {
    const browser = await chromium.launch({
        headless: true,
        ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
            ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {})
    });
    try {
        const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
        await page.route("**/*", route => {
            const url = route.request().url();
            if (url.startsWith("https://maps.googleapis.com/maps/api/js")) {
                return route.fulfill({ contentType: "application/javascript", body: googleMock });
            }
            if (assetsDir && assets[url]) return route.fulfill({ path: path.join(assetsDir, assets[url]) });
            if (url.startsWith(baseUrl) || assets[url]) return route.continue();
            return route.abort();
        });

        await page.goto(`${baseUrl}/destinations.html`, { waitUntil: "domcontentloaded" });
        await page.locator(".btn-pin-focus").first().click();
        const nearbyLink = new URL(await page.locator('#externalNearbySearch [data-search-type="restaurants"]').getAttribute("href"));
        assert.match(nearbyLink.searchParams.get("query"), /restaurants near Amalfi Coast/);
        assert.equal(nearbyLink.searchParams.get("api"), "1");
        await page.locator("#nearbySearchBtn").click();
        assert.match(await page.locator("#nearbyStatus").innerText(), /Enable Google Maps/);
        await page.locator("#destinationSearchInput").fill("Paris");
        const cityLink = new URL(await page.locator('#externalCitySearch [data-search-type="hotels"]').getAttribute("href"));
        assert.equal(cityLink.searchParams.get("query"), "hotels near Paris");
        await page.locator("#worldwideSearchBtn").click();
        assert.match(await page.locator("#appToastMessage").innerText(), /Enable Google Maps/);

        await page.evaluate(() => localStorage.setItem("wanderlust_google_api_key", "test-key-not-real"));
        await page.reload({ waitUntil: "domcontentloaded" });
        await page.waitForFunction(() => document.getElementById("appToastMessage").textContent.includes("connected"));
        await page.locator(".btn-pin-focus").first().click();
        for (const type of ["tourist_attraction", "lodging", "restaurant"]) {
            await page.locator("#nearbyType").selectOption(type);
            await page.locator("#nearbySearchBtn").click();
            await page.getByText("Example <b>place</b>", { exact: false }).waitFor();
            assert.equal(await page.locator("#nearbyResults b").count(), 0);
            assert.equal(await page.evaluate(() => window.__nearbyRequests.at(-1).includedTypes[0]), type);
            assert.equal(await page.locator("#nearbyResults button").count(), 1);
        }
        assert.equal(await page.evaluate(() => window.__nearbyRequests[0].locationRestriction.radius), 5000);
        assert.ok(await page.evaluate(() => window.__mockMarkers.some(marker => marker.options.label === "1")));

        await page.evaluate(() => { window.__nearbyMode = "empty"; });
        await page.locator("#nearbySearchBtn").click();
        await page.getByText("No nearby places found. Try another category.").waitFor();
        await page.evaluate(() => { window.__nearbyMode = "error"; });
        await page.locator("#nearbySearchBtn").click();
        await page.getByText("Nearby search failed. Check your Google Places API access and try again.").waitFor();

        await page.evaluate(() => { window.__nearbyMode = "delayed"; });
        await page.locator("#nearbySearchBtn").click();
        await page.waitForFunction(() => typeof window.__finishNearby === "function");
        await page.locator(".btn-pin-focus").nth(1).click();
        await page.evaluate(() => window.__finishNearby({ places: [{ displayName: "Stale", location: {} }] }));
        await page.waitForTimeout(100);
        assert.equal(await page.locator("#nearbyResults").innerText(), "");

        await page.locator("#destinationSearchInput").fill("Paris");
        await page.locator("#worldwideSearchBtn").click();
        await page.locator("#customAutocompleteList button").click();
        await page.locator("#destinationDetailModal.show").waitFor();
        assert.equal(await page.locator("#modalTitle").innerText(), "Paris <img src=x onerror=alert(1)>");
        assert.equal(await page.locator("#destinationsGrid img").count(), 1);
        assert.equal(await page.locator("#modalWishlistBtn").isDisabled(), true);
        assert.equal(await page.evaluate(() => localStorage.getItem("wanderlust_wishlist")), null);
        assert.match(await page.locator("#packageHeading").innerText(), /travel packages/i);
        assert.equal(await page.locator("#modalBudget").innerText(), "Not available");
        console.log("Nearby and worldwide search checks passed using mocked Google Places.");
    } finally {
        await browser.close();
    }
})().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
