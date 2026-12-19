const assert = require("assert").strict;
const path = require("path");
const { chromium } = require("playwright");

const baseUrl = process.env.BASE_URL || "https://earlmarvin76.github.io/submission-project";
const screenshotDir = path.join(__dirname, "screenshots");
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;

async function openPage(page, url) {
    const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    assert.ok(response, `No response received for ${url}`);
    return response;
}

async function screenshot(page, name) {
    await page.screenshot({ path: path.join(screenshotDir, name), timeout: 30000 });
}

(async () => {
    const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
    try {
        const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await desktop.newPage();
        await openPage(page, `${baseUrl}/destinations.html`);
        await page.locator("#destinationsGrid .destination-card").first().waitFor({ state: "visible", timeout: 30000 });

        await page.locator("#destinationSearchInput").fill("no-such-destination");
        await page.locator('#destinationSearchForm button[type="submit"]').click();
        await page.locator("#emptyResultsBox").waitFor({ state: "visible" });
        assert.equal(await page.locator("#resultsCountText").innerText(), "Showing 0 destinations");
        await page.locator("#emptyResultsBox").scrollIntoViewIfNeeded();
        await screenshot(page, "state-empty-search.png");

        await page.locator("#emptyResetBtn").click();
        await page.locator("#destinationsGrid .btn-view-details").first().click();
        await page.locator("#destinationDetailModal.show").waitFor({ state: "visible" });
        assert.ok((await page.locator("#modalTitle").innerText()).trim());
        await screenshot(page, "state-destination-modal.png");
        await page.locator("#destinationDetailModal .btn-close").click();
        await page.locator("#destinationDetailModal").waitFor({ state: "hidden" });

        await page.locator("#destinationsGrid .btn-wishlist-float").first().click();
        assert.equal((await page.locator("#wishlistCountBadge").innerText()).trim(), "1");
        await page.locator('[data-bs-target="#wishlistDrawer"]').click();
        await page.locator("#wishlistDrawer.show").waitFor({ state: "visible" });
        assert.ok((await page.locator("#wishlistItemsContainer").innerText()).trim());
        await screenshot(page, "state-wishlist-drawer.png");

        const tablet = await browser.newContext({ viewport: { width: 768, height: 1024 } });
        const tabletPage = await tablet.newPage();
        for (const [file, name] of [
            ["index.html", "tablet-index.png"],
            ["destinations.html", "tablet-destinations.png"],
            ["wishlist.html", "tablet-wishlist.png"]
        ]) {
            const response = await openPage(tabletPage, `${baseUrl}/${file}`);
            assert.equal(response.status(), 200);
            await tabletPage.locator("nav").waitFor({ state: "visible" });
            await screenshot(tabletPage, name);
        }

        for (const [viewport, name] of [
            [{ width: 1440, height: 900 }, "desktop-404-live.png"],
            [{ width: 375, height: 812 }, "mobile-404-live.png"]
        ]) {
            const context = await browser.newContext({ viewport });
            const notFound = await context.newPage();
            const response = await openPage(notFound, `${baseUrl}/this-page-does-not-exist.html`);
            assert.equal(response.status(), 404, "The missing URL must return HTTP 404.");
            await notFound.getByRole("heading", { name: "This destination could not be found" }).waitFor({ state: "visible" });
            await screenshot(notFound, name);
            await context.close();
        }
        await desktop.close();
        await tablet.close();
        console.log("Captured interaction, tablet, and deployed 404 evidence.");
    } finally {
        await browser.close();
    }
})().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
