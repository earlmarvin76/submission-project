const { chromium } = require("playwright");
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

(async () => {
    fs.mkdirSync(screenshotDir, { recursive: true });
    const browser = await chromium.launch({
        headless: true,
        executablePath: "/home/sididaramy/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome"
    });
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await desktop.newPage();
    await page.route("**/*", route => {
        if (route.request().url().startsWith(baseUrl)) {
            route.continue();
        } else {
            route.abort();
        }
    });
    const consoleErrors = [];
    page.on("console", message => {
        if (message.type() === "error") consoleErrors.push(message.text());
    });

    for (const name of ["index.html", "destinations.html", "wishlist.html", "404.html"]) {
        await page.goto(`${baseUrl}/${name}`, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForTimeout(1500);
        await capturePage(page, `desktop-${name.replace(".html", "")}.png`);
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
    await mobilePage.route("**/*", route => {
        if (route.request().url().startsWith(baseUrl)) {
            route.continue();
        } else {
            route.abort();
        }
    });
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
