(function (root, factory) {
    const utils = factory();
    if (typeof module === "object" && module.exports) {
        module.exports = utils;
    }
    if (root) {
        root.WanderLustUtils = utils;
    }
})(typeof window !== "undefined" ? window : globalThis, function () {
    function normalizeText(value) {
        return String(value || "").trim().toLowerCase();
    }

    function filterDestinations(destinations, category, query) {
        const normalizedCategory = normalizeText(category);
        const normalizedQuery = normalizeText(query);

        return destinations.filter(destination => {
            const matchesCategory =
                normalizedCategory === "all" ||
                normalizeText(destination.category) === normalizedCategory;
            const searchableText = [
                destination.name,
                destination.country,
                destination.category
            ].map(normalizeText).join(" ");

            return matchesCategory &&
                (!normalizedQuery || searchableText.includes(normalizedQuery));
        });
    }

    function toggleWishlistId(wishlist, destination) {
        if (!destination || !destination.id) return wishlist;

        const exists = wishlist.some(item => item.id === destination.id);
        return exists
            ? wishlist.filter(item => item.id !== destination.id)
            : wishlist.concat(destination);
    }

    function formatDestinationCount(count) {
        return `${count} destination${count === 1 ? "" : "s"}`;
    }

    function googleMapsSearchUrl(query) {
        return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    }

    return {
        normalizeText,
        filterDestinations,
        toggleWishlistId,
        formatDestinationCount,
        googleMapsSearchUrl
    };
});
