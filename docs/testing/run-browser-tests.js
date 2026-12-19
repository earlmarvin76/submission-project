const { chromium } = require("playwright");
const assert = require("assert").strict;
const fs = require("fs");
const path = require("path");

const baseUrl = process.env.BASE_URL || "https://earlmarvin76.github.io/submission-project";
const screenshotDir = path.join(__dirname, "screenshots");

async function capturePage(page, name) {
    await page.screenshot({
        path: path.join(screenshotDir, name),
        fullPage: false,
        timeout: 30000
    });
}

async function verifyMapMarkerUsability(page) {
    const cluster = page.locator("#interactiveMap .map-cluster-icon").first();
    await cluster.waitFor({ state: "visible", timeout: 10000 });
    const clusterSize = await cluster.evaluate(element => ({
        width: element.getBoundingClientRect().width,
        height: element.getBoundingClientRect().height
    }));
    if (clusterSize.width > 36 || clusterSize.height > 36) {
        throw new Error(`Map cluster marker is too large (${clusterSize.width}x${clusterSize.height}px).`);
    }

    const firstMarker = page.locator("#interactiveMap .leaflet-marker-icon:not(.map-cluster-icon)").first();
    await firstMarker.waitFor({ state: "visible", timeout: 10000 });

    const size = await firstMarker.evaluate(element => ({
        width: element.getBoundingClientRect().width,
        height: element.getBoundingClientRect().height
    }));
    if (size.width > 24 || size.height > 24) {
        throw new Error(`Map marker is too large (${size.width}x${size.height}px).`);
    }

    if (await page.locator("#interactiveMap .leaflet-tooltip").count() > 0) {
        throw new Error("Map city labels should not be permanently visible.");
    }

    await firstMarker.hover();
    const tooltip = page.locator("#interactiveMap .leaflet-tooltip");
    await tooltip.waitFor({ state: "visible", timeout: 5000 });
    if (!(await tooltip.innerText()).trim()) {
        throw new Error("Hovering a map marker should reveal its city name.");
    }
    await page.mouse.move(0, 0);
}

async function verifySearchControls(page) {
    const search = page.locator("#destinationSearchInput");
    const results = page.locator("#resultsCountText");
    const suggestions = page.locator("#customAutocompleteList");
    const osmRoute = "**/nominatim.openstreetmap.org/search**";

    await page.route(osmRoute, async route => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        await route.fulfill({
            json: [{ name: "Kyoto", display_name: "Kyoto, Japan", lat: "35", lon: "135" }]
        });
    });

    await page.locator('[data-category="Cultural"]').click();
    const requestReceived = page.waitForRequest(osmRoute, { timeout: 10000 });
    await search.fill("Kyoto");
    await requestReceived;
    await page.locator('#destinationSearchForm button[type="submit"]').click();
    assert.equal(await results.innerText(), "Showing 1 destination");
    assert.match(await page.locator("#destinationsGrid").innerText(), /Kyoto/);
    await page.waitForFunction(() => {
        const card = document.querySelector("#destinationsGrid .destination-card");
        const nav = document.querySelector(".navbar-travel");
        const categories = document.querySelector(".category-bar");
        if (!card || !nav || !categories) return false;
        const rect = card.getBoundingClientRect();
        return rect.top >= nav.offsetHeight + categories.offsetHeight &&
            rect.top < window.innerHeight;
    }, null, { timeout: 5000 });

    await page.locator("#resetSearchBtn").click();
    assert.equal(await search.inputValue(), "");
    assert.equal(await results.innerText(), "Showing 8 destinations");
    assert.equal(await page.locator('.cat-pill[data-category="All"]').evaluate(element => element.classList.contains("active")), true);
    assert.equal(await page.locator("#appToastMessage").innerText(), "Search and filters reset.");
    await page.waitForTimeout(1200);
    assert.equal(await suggestions.isVisible(), false);

    await search.fill("no-such-destination");
    await page.locator('#destinationSearchForm button[type="submit"]').click();
    assert.equal(await results.innerText(), "Showing 0 destinations");
    assert.equal(await page.locator("#emptyResultsBox").isVisible(), true);
    await page.waitForFunction(() => {
        const empty = document.getElementById("emptyResultsBox");
        const nav = document.querySelector(".navbar-travel");
        const categories = document.querySelector(".category-bar");
        if (!empty || !nav || !categories) return false;
        const rect = empty.getBoundingClientRect();
        return rect.top >= nav.offsetHeight + categories.offsetHeight &&
            rect.top < window.innerHeight;
    }, null, { timeout: 5000 });
    await page.locator("#emptyResetBtn").click();
    assert.equal(await search.inputValue(), "");
    assert.equal(await results.innerText(), "Showing 8 destinations");
    await page.unroute(osmRoute);
}

(async () => {
    fs.mkdirSync(screenshotDir, { recursive: true });
    const browser = await chromium.launch({
        headless: true,
        executablePath: "/home/sididaramy/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome"
    });
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await desktop.newPage();
    const consoleErrors = [];
    page.on("console", message => {
        if (message.type() === "error") consoleErrors.push(message.text());
    });

    for (const name of ["index.html", "destinations.html", "wishlist.html", "404.html"]) {
        await page.goto(`${baseUrl}/${name}`, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForTimeout(1500);
        if (name === "destinations.html") await verifyMapMarkerUsability(page);
        await capturePage(page, `desktop-${name.replace(".html", "")}.png`);
        if (name === "destinations.html") await verifySearchControls(page);
    }

    await page.goto(`${baseUrl}/destinations.html`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1500);
    await page.locator('[data-category="Beaches"]').click();
    await page.waitForTimeout(300);
    await capturePage(page, "desktop-search-category-success.png");

    await page.locator("#destinationSearchInput").fill("no-such-destination");
    await page.locator("#destinationSearchForm").evaluate(form => form.requestSubmit());
    await page.waitForTimeout(300);
    await capturePage(page, "desktop-search-empty-success.png");

    await page.locator("#emptyResetBtn").click();
    await page.waitForTimeout(300);
    const firstWishlistButton = page.locator(".btn-wishlist-float").first();
    if (await firstWishlistButton.count()) {
        await firstWishlistButton.click();
        await page.waitForTimeout(300);
    }
    await capturePage(page, "desktop-wishlist-success.png");

    await page.goto(`${baseUrl}/this-page-does-not-exist.html`, {
        waitUntil: "domcontentloaded",
        timeout: 30000
    });
    await page.waitForTimeout(1500);
    await capturePage(page, "desktop-404-success.png");

    const mobile = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const mobilePage = await mobile.newPage();
    for (const name of ["index.html", "destinations.html", "wishlist.html", "404.html"]) {
        await mobilePage.goto(`${baseUrl}/${name}`, { waitUntil: "domcontentloaded", timeout: 30000 });
        await mobilePage.waitForTimeout(1500);
        await capturePage(mobilePage, `mobile-${name.replace(".html", "")}.png`);
    }

    await desktop.close();
    await mobile.close();
    await browser.close();

    console.log(JSON.stringify({
        screenshots: fs.readdirSync(screenshotDir).filter(name => name.endsWith(".png")).sort(),
        consoleErrors
    }, null, 2));
})();
