const {
    normalizeText,
    filterDestinations,
    toggleWishlistId,
    formatDestinationCount,
    googleMapsSearchUrl
} = require("./wanderlust-utils");

test("builds a properly encoded Google Maps search link without an API key", () => {
    const url = new URL(googleMapsSearchUrl("restaurants near Paris & Île-de-France"));
    expect(url.origin + url.pathname).toBe("https://www.google.com/maps/search/");
    expect(url.searchParams.get("api")).toBe("1");
    expect(url.searchParams.get("query")).toBe("restaurants near Paris & Île-de-France");
    expect(url.searchParams.has("key")).toBe(false);
});

const destinations = [
    { id: "amalfi", name: "Amalfi Coast", country: "Italy", category: "Beaches" },
    { id: "banff", name: "Banff", country: "Canada", category: "Mountains" },
    { id: "kyoto", name: "Kyoto", country: "Japan", category: "Cultural" }
];

test("normalizes search text", () => {
    expect(normalizeText("  ITALY ")).toBe("italy");
});

test("returns destinations for the All category", () => {
    expect(filterDestinations(destinations, "All", "")).toHaveLength(3);
});

test("filters destinations by category", () => {
    expect(filterDestinations(destinations, "Beaches", "")).toEqual([destinations[0]]);
});

test("searches name, country and category without case sensitivity", () => {
    expect(filterDestinations(destinations, "All", "japan")).toEqual([destinations[2]]);
});

test("combines category and search filters", () => {
    expect(filterDestinations(destinations, "Mountains", "banff")).toEqual([destinations[1]]);
    expect(filterDestinations(destinations, "Beaches", "banff")).toEqual([]);
});

test("adds a destination to the wishlist once", () => {
    const first = toggleWishlistId([], destinations[0]);
    expect(first).toEqual([destinations[0]]);
    expect(toggleWishlistId(first, destinations[0])).toEqual([]);
});

test("does not add an invalid destination", () => {
    expect(toggleWishlistId([], null)).toEqual([]);
    expect(toggleWishlistId([], { name: "Missing ID" })).toEqual([]);
});

test("formats destination counts correctly", () => {
    expect(formatDestinationCount(0)).toBe("0 destinations");
    expect(formatDestinationCount(1)).toBe("1 destination");
    expect(formatDestinationCount(3)).toBe("3 destinations");
});
