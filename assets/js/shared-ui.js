(function () {
    const mountPoint = document.getElementById("sharedUiComponents");
    if (!mountPoint) {
        throw new Error("Shared UI mount point is missing.");
    }

    const isHomePage = document.body.dataset.page === "home";
    const apiHelpText = isHomePage
        ? '<p class="small text-muted">Wakanda uses Leaflet and OpenStreetMap by default. Enter a Google Cloud API key to enable Google Maps and Places.</p>'
        : "";
    const wishlistIcon = isHomePage
        ? '<i class="bi bi-heart-fill text-warning me-2"></i>'
        : "";
    const footerDetails = isHomePage
        ? '<p class="small opacity-75 mb-0">Bootstrap 5, jQuery, Leaflet and OpenStreetMap.</p>'
        : "";

    mountPoint.innerHTML = `
        <div class="modal fade" id="apiSettingsModal" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content shadow">
                    <div class="modal-header text-white modal-header-teal">
                        <h3 class="h5 modal-title fw-bold">Google Maps &amp; Places API Setup</h3>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4">
                        ${apiHelpText}
                        <label for="googleApiKeyInput" class="form-label fw-semibold small">Google Maps JavaScript API Key</label>
                        <input type="text" id="googleApiKeyInput" class="form-control rounded-3" placeholder="AIzaSy...">
                    </div>
                    <div class="modal-footer border-0 px-4 pb-4 d-flex justify-content-between">
                        <button type="button" id="clearApiKeyBtn" class="btn btn-outline-danger btn-sm rounded-pill px-3">Use Demo Mode</button>
                        <button type="button" id="saveApiKeyBtn" class="btn btn-coral btn-sm px-4 py-2">Save &amp; Activate</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="offcanvas offcanvas-end" tabindex="-1" id="wishlistDrawer" role="dialog" aria-modal="true" aria-labelledby="wishlistDrawerLabel">
            <div class="offcanvas-header text-white offcanvas-header-teal">
                <h2 class="h5 offcanvas-title fw-bold brand-font" id="wishlistDrawerLabel">${wishlistIcon}My Travel Wishlist</h2>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas"></button>
            </div>
            <div class="offcanvas-body d-flex flex-column">
                <div id="wishlistItemsContainer" class="flex-grow-1 overflow-auto"></div>
                <div class="pt-3 border-top mt-3">
                    <button id="clearWishlistBtn" class="btn btn-outline-secondary btn-sm w-100 rounded-pill">Clear All Saved Places</button>
                </div>
            </div>
        </div>

        <div class="toast-container-custom">
            <div id="appToast" class="toast align-items-center text-white border-0 rounded-4 shadow-lg toast-teal" role="alert">
                <div class="d-flex">
                    <div class="toast-body fw-semibold" id="appToastMessage">Action completed!</div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                </div>
            </div>
        </div>

        <footer class="py-4 mt-5 text-center text-white footer-navy">
            <div class="container">
                <p class="mb-1 brand-font fs-5">Wakan<span class="accent-sunset-text">da</span> Travel Explorer</p>
                ${footerDetails}
            </div>
        </footer>
    `;

    const detailBody = document.querySelector("#destinationDetailModal .modal-body");
    if (detailBody) {
        detailBody.insertAdjacentHTML("beforeend", `
            <section class="border-top mt-4 pt-3" aria-labelledby="packageHeading">
                <h3 class="h5 fw-bold" id="packageHeading">Explore travel packages</h3>
                <p class="small text-muted">Browse providers independently. These links are not sponsored or affiliate links; packages, prices and availability are set by the provider.</p>
                <a class="btn btn-outline-primary rounded-pill" href="https://www.tui.co.uk/destinations/holiday-destinations" target="_blank" rel="noopener noreferrer">Browse TUI holidays <span class="visually-hidden">(opens in a new tab)</span></a>
            </section>
        `);
    }
})();
