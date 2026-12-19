/**
         * WanderLust Holiday Destination Explorer
         * Architecture:
         * 1. Curated Holiday Dataset with rich metadata (coordinates, attractions, weather, budget).
         * 2. Dual Mapping & Places Engine:
         *    - Mode A (Default / Out-of-the-box): Leaflet + OpenStreetMap + Curated Data.
         *    - Mode B (Google API Key Active): Google Maps and Places search.
         * 3. Persistent Wishlist managed via localStorage.
         */

        $(document).ready(function () {
            // ==================================================================
            // 1. CURATED DESTINATION DATABASE (FALLBACK & FEATURED ESCAPES)
            // ==================================================================
            const curatedDestinations = [
                {
                    id: "dest-amalfi",
                    name: "Amalfi Coast & Positano",
                    country: "Italy",
                    category: "Beaches",
                    lat: 40.6281,
                    lng: 14.4850,
                    rating: 4.9,
                    reviews: 3420,
                    budget: "$240 – $380 / day",
                    bestTime: "May – June & September",
                    weather: "26°C • Mediterranean Sun",
                    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80",
                    summary: "Dramatic pastel cliffside villages tumbling into the turquoise Tyrrhenian Sea, famed for lemon groves, coastal boat tours, and candlelit trattorias.",
                    attractions: [
                        { name: "Spiaggia Grande Beach", type: "Beach & Promenade" },
                        { name: "Path of the Gods (Sentiero degli Dei)", type: "Scenic Coastal Hike" },
                        { name: "Villa Rufolo Gardens, Ravello", type: "Historic Landmark" },
                        { name: "Capri Island Blue Grotto Boat Tour", type: "Day Excursion" }
                    ]
                },
                {
                    id: "dest-kyoto",
                    name: "Kyoto & Arashiyama",
                    country: "Japan",
                    category: "Cultural",
                    lat: 35.0116,
                    lng: 135.7681,
                    rating: 4.9,
                    reviews: 5180,
                    budget: "$150 – $250 / day",
                    bestTime: "March – May & Oct – Nov",
                    weather: "19°C • Crisp & Pleasant",
                    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80",
                    summary: "Japan's imperial cultural heartland boasting thousands of vermilion torii gates, tranquil Zen rock gardens, bamboo forests, and traditional tea ceremonies.",
                    attractions: [
                        { name: "Fushimi Inari Taisha Shrine", type: "Sacred Shrine" },
                        { name: "Arashiyama Bamboo Grove", type: "Nature Walk" },
                        { name: "Kinkaku-ji (Golden Pavilion)", type: "UNESCO Temple" },
                        { name: "Gion Historic Geisha District", type: "Cultural Quarter" }
                    ]
                },
                {
                    id: "dest-banff",
                    name: "Banff & Lake Louise",
                    country: "Canada",
                    category: "Mountains",
                    lat: 51.4968,
                    lng: -115.9281,
                    rating: 4.8,
                    reviews: 2890,
                    budget: "$210 – $340 / day",
                    bestTime: "June – August & Dec – March",
                    weather: "18°C Summer / -6°C Ski",
                    image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=900&q=80",
                    summary: "Glacier-fed emerald lakes framed by towering Canadian Rockies peaks, offering world-class alpine hiking, canoeing, hot springs, and winter skiing.",
                    attractions: [
                        { name: "Moraine Lake & Valley of Ten Peaks", type: "Glacial Lake" },
                        { name: "Banff Gondola to Sulphur Mountain", type: "Panoramic Summit" },
                        { name: "Johnston Canyon Icewalk", type: "Waterfall Trail" },
                        { name: "Fairmont Chateau Lake Louise", type: "Iconic Alpine Stay" }
                    ]
                },
                {
                    id: "dest-santorini",
                    name: "Santorini & Oia",
                    country: "Greece",
                    category: "Beaches",
                    lat: 36.4618,
                    lng: 25.3753,
                    rating: 4.8,
                    reviews: 4120,
                    budget: "$220 – $390 / day",
                    bestTime: "April – October",
                    weather: "27°C • Warm Aegean Breeze",
                    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=80",
                    summary: "Whitewashed Cycladic architecture crowned with cobalt-blue domes perched high above a submerged volcanic caldera with legendary sunsets.",
                    attractions: [
                        { name: "Oia Castle Sunset Viewpoint", type: "Iconic Vista" },
                        { name: "Red Beach (Kokkini Paralia)", type: "Volcanic Beach" },
                        { name: "Caldera Catamaran Sunset Cruise", type: "Sailing & Hot Springs" },
                        { name: "Ancient Akrotiri Archaeological Site", type: "Minoan Ruins" }
                    ]
                },
                {
                    id: "dest-reykjavik",
                    name: "Reykjavik & Golden Circle",
                    country: "Iceland",
                    category: "Adventure",
                    lat: 64.1466,
                    lng: -21.9426,
                    rating: 4.9,
                    reviews: 2340,
                    budget: "$260 – $400 / day",
                    bestTime: "Sept – March (Aurora) / June – Aug",
                    weather: "11°C Summer / 1°C Winter",
                    image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=900&q=80",
                    summary: "Land of fire and ice where geothermal lagoons, thundering waterfalls, black-sand volcanic beaches, and dancing Northern Lights await.",
                    attractions: [
                        { name: "Blue Lagoon Geothermal Spa", type: "Thermal Resort" },
                        { name: "Gullfoss Waterfall & Geysir", type: "Golden Circle" },
                        { name: "Reynisfjara Black Sand Beach", type: "Coastal Wonder" },
                        { name: "Silfra Fissure Snorkeling", type: "Tectonic Adventure" }
                    ]
                },
                {
                    id: "dest-barcelona",
                    name: "Barcelona",
                    country: "Spain",
                    category: "Cities",
                    lat: 41.3874,
                    lng: 2.1686,
                    rating: 4.7,
                    reviews: 6210,
                    budget: "$160 – $260 / day",
                    bestTime: "May – June & Sept – Oct",
                    weather: "24°C • Sunny Coastal City",
                    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=900&q=80",
                    summary: "A vibrant Mediterranean metropolis blending Antoni Gaudí's whimsical modernist architecture, bustling tapas markets, and golden city beaches.",
                    attractions: [
                        { name: "Basílica de la Sagrada Família", type: "Gaudí Masterpiece" },
                        { name: "Park Güell Mosaic Terraces", type: "Architectural Park" },
                        { name: "Gothic Quarter (Barri Gòtic)", type: "Historic Old Town" },
                        { name: "Mercat de la Boqueria", type: "Gourmet Food Hall" }
                    ]
                },
                {
                    id: "dest-queenstown",
                    name: "Queenstown & Milford Sound",
                    country: "New Zealand",
                    category: "Adventure",
                    lat: -45.0312,
                    lng: 168.6626,
                    rating: 4.9,
                    reviews: 1980,
                    budget: "$190 – $310 / day",
                    bestTime: "December – February & July – Aug",
                    weather: "21°C Summer / 8°C Winter",
                    image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=900&q=80",
                    summary: "Set on the shores of Lake Wakatipu against the Southern Alps, renowned as the adventure capital of the world and gateway to dramatic fjords.",
                    attractions: [
                        { name: "Milford Sound Fjord Cruise", type: "Natural Wonder" },
                        { name: "Skyline Queenstown & Luge", type: "Mountain Adventure" },
                        { name: "Kawarau Gorge Suspension Bridge", type: "Bungee & Jetboat" },
                        { name: "Glenorchy & Routeburn Track", type: "Alpine Scenic Drive" }
                    ]
                },
                {
                    id: "dest-zermatt",
                    name: "Zermatt & The Matterhorn",
                    country: "Switzerland",
                    category: "Mountains",
                    lat: 46.0207,
                    lng: 7.7491,
                    rating: 4.9,
                    reviews: 2670,
                    budget: "$290 – $450 / day",
                    bestTime: "July – Sept & Dec – April",
                    weather: "16°C Summer / -4°C Winter",
                    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=900&q=80",
                    summary: "A car-free Swiss alpine village nestled beneath the iconic pyramid peak of the Matterhorn, offering cogwheel railways and luxury chalets.",
                    attractions: [
                        { name: "Gornergrat Cogwheel Railway", type: "Glacier Panorama" },
                        { name: "Matterhorn Glacier Paradise", type: "Highest Cable Car" },
                        { name: "Five Lakes Walk (5-Seenweg)", type: "Reflection Hike" },
                        { name: "Hinterdorfstrasse Historic Chalets", type: "Alpine Village" }
                    ]
                }
            ];

            // ==================================================================
            // 2. APPLICATION STATE & STORAGE
            // ==================================================================
            let activeDestinations = [...curatedDestinations];
            let currentCategory = "All";
            let currentSearchQuery = "";
            let wishlist = JSON.parse(localStorage.getItem("wanderlust_wishlist")) || [];
            let googleApiKey = localStorage.getItem("wanderlust_google_api_key") || "";

            // Map & Markers references
            let isGoogleMapsActive = false;
            let leafletMap = null;
            let leafletMarkerGroup = null;
            let leafletMarkers = {};
            let googleMap = null;
            let googleMarkers = [];
            let googlePlaceClass = null;
            let nearbyMarkers = [];
            let nearbyDestination = null;
            let nearbyRequestVersion = 0;
            let worldwideRequestVersion = 0;
            let mapLoadVersion = 0;
            let activeModalDestination = null;

            function escapeHtml(value) {
                return String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
                    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
                })[character]);
            }

            // Bootstrap Toast Helper
            const toastEl = document.getElementById("appToast");
            const bsToast = toastEl ? new bootstrap.Toast(toastEl, { delay: 3000 }) : null;
            function showToast(msg) {
                $("#appToastMessage").text(msg);
                if (bsToast) bsToast.show();
            }

            // ==================================================================
            // 3. INITIALIZE MAP ENGINE (GOOGLE MAPS OR LEAFLET FALLBACK)
            // ==================================================================
            function initApp() {
                updateWishlistUI();
                renderWishlistPage();

                if ($("#interactiveMap").length === 0) {
                    renderDestinations();
                } else if (googleApiKey && googleApiKey.trim().length > 10) {
                    $("#googleApiKeyInput").val(googleApiKey);
                    loadGoogleMapsScript(googleApiKey);
                } else {
                    initLeafletMap();
                    renderDestinations();
                }
            }

            // Initialize Leaflet (OpenStreetMap) Fallback Map
            function initLeafletMap() {
                mapLoadVersion++;
                isGoogleMapsActive = false;
                googlePlaceClass = null;
                worldwideRequestVersion++;
                clearNearbyPlaces();
                nearbyDestination = null;
                $("#externalNearbySearch").addClass("d-none");
                activeDestinations = activeDestinations.filter(destination => !destination.id.startsWith("gplace-"));
                $("#nearbyDestination").text("Choose a destination and select View on Map.");
                $("#nearbyStatus").text("Nearby search requires Google Maps and Places API (New).");
                $("#apiStatusLabel").text("Demo Map Mode");
                $("#mapEngineBadge").html('<i class="bi bi-geo-alt-fill text-warning me-1"></i> Interactive Map (OpenStreetMap + Curated Places)');
                if ($("#interactiveMap").length === 0) return;

                if (leafletMap) {
                    leafletMap.remove();
                }
                if (googleMap) {
                    googleMap = null;
                    $("#interactiveMap").empty();
                }
                leafletMarkerGroup = null;

                leafletMap = L.map("interactiveMap", {
                    center: [28.0, 12.0],
                    zoom: 2,
                    maxZoom: 18,
                    scrollWheelZoom: true
                });

                if (typeof L.markerClusterGroup === "function") {
                    leafletMarkerGroup = L.markerClusterGroup({
                        maxClusterRadius: 42,
                        showCoverageOnHover: false,
                        zoomToBoundsOnClick: true,
                        spiderfyOnMaxZoom: true,
                        iconCreateFunction: cluster => L.divIcon({
                            className: "map-cluster-icon",
                            html: `<span aria-hidden="true">${cluster.getChildCount()}</span>`,
                            iconSize: [32, 32]
                        })
                    });
                    leafletMap.addLayer(leafletMarkerGroup);
                }

                L.tileLayer("https://tile.openstreetmap.de/{z}/{x}/{y}.png", {
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
                    maxZoom: 18
                }).addTo(leafletMap);
            }

            // Dynamically Load Google Maps + Places API when API Key is provided
            function loadGoogleMapsScript(apiKey) {
                const loadVersion = ++mapLoadVersion;
                googlePlaceClass = null;
                worldwideRequestVersion++;
                clearNearbyPlaces();
                window.onGoogleMapsReady = async function () {
                    if (loadVersion !== mapLoadVersion) return;
                    isGoogleMapsActive = true;
                    $("#apiStatusLabel").text("Google Maps Active");
                    $("#mapEngineBadge").html('<i class="bi bi-google text-warning me-1"></i> Live Google Maps & Places API');

                    if (leafletMap) {
                        leafletMap.remove();
                        leafletMap = null;
                    }

                    googleMap = new google.maps.Map(document.getElementById("interactiveMap"), {
                        center: { lat: 28.0, lng: 12.0 },
                        zoom: 2,
                        mapTypeControl: false,
                        streetViewControl: false,
                        styles: [
                            { featureType: "water", elementType: "geometry", stylers: [{ color: "#b3d8e6" }] },
                            { featureType: "landscape", elementType: "geometry", stylers: [{ color: "#f8f9fa" }] }
                        ]
                    });

                    renderDestinations();
                    try {
                        const placesLibrary = await google.maps.importLibrary("places");
                        if (loadVersion !== mapLoadVersion) return;
                        googlePlaceClass = placesLibrary.Place;
                        showToast("Google Maps & Places API connected!");
                    } catch (error) {
                        if (loadVersion !== mapLoadVersion) return;
                        console.error("Could not load Google Places:", error);
                        showToast("Google Maps loaded, but Places could not be loaded.");
                    }
                };

                // Handle invalid API key auth failure gracefully
                window.gm_authFailure = function () {
                    if (loadVersion !== mapLoadVersion) return;
                    showToast("Invalid Google Maps API Key. Reverting to Demo Map Mode.");
                    localStorage.removeItem("wanderlust_google_api_key");
                    googleApiKey = "";
                    initLeafletMap();
                    renderDestinations();
                };

                const existingScript = document.getElementById("googleMapsScriptTag");
                if (existingScript) existingScript.remove();

                const script = document.createElement("script");
                script.id = "googleMapsScriptTag";
                script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places&callback=onGoogleMapsReady`;
                script.async = true;
                script.defer = true;
                script.onerror = function () {
                    if (loadVersion !== mapLoadVersion) return;
                    showToast("Google Maps could not be loaded. Using the demo map.");
                    initLeafletMap();
                    renderDestinations();
                };
                document.head.appendChild(script);
            }

            function dismissSearchSuggestions() {
                worldwideRequestVersion++;
                $("#customAutocompleteList").hide().empty();
            }

            function updateExternalSearchLinks(container, destination) {
                $(container).find("a[data-search-type]").each(function () {
                    const type = $(this).data("search-type");
                    const query = type === "city" ? destination : `${type} near ${destination}`;
                    $(this).attr("href", window.WanderLustUtils.googleMapsSearchUrl(query));
                });
            }

            $("#destinationSearchInput").on("input", function () {
                currentSearchQuery = $(this).val().trim();
                dismissSearchSuggestions();
                updateExternalSearchLinks("#externalCitySearch", currentSearchQuery);
                renderDestinations();
            });

            $("#externalCitySearch a, #externalNearbySearch a").on("click", function (event) {
                if ($(this).closest("#externalCitySearch").length && !$("#destinationSearchInput").val().trim()) {
                    event.preventDefault();
                    showToast("Enter a city before opening Google Maps.");
                    $("#destinationSearchInput").trigger("focus");
                } else if (this.href.length > 2048) {
                    event.preventDefault();
                    showToast("The search is too long. Enter a shorter city name.");
                }
            });

            $("#worldwideSearchBtn").on("click", async function () {
                const query = $("#destinationSearchInput").val().trim();
                if (!query) {
                    showToast("Enter a city to search worldwide.");
                    return;
                }
                if (!googlePlaceClass || !isGoogleMapsActive) {
                    showToast("Enable Google Maps and Places to search worldwide.");
                    return;
                }
                dismissSearchSuggestions();
                const requestVersion = worldwideRequestVersion;
                $("#customAutocompleteList").text("Searching Google Places...").show();
                try {
                    const { places } = await googlePlaceClass.searchByText({
                        textQuery: query,
                        fields: ["id", "displayName", "formattedAddress", "location"],
                        maxResultCount: 5
                    });
                    if (requestVersion !== worldwideRequestVersion) return;
                    const $list = $("#customAutocompleteList").empty().show();
                    const matches = places.filter(place => place.id && place.displayName && place.location);
                    if (!matches.length) {
                        $list.text("No places found. Try a different search.");
                        return;
                    }
                    matches.forEach(place => {
                        const $button = $('<button type="button" class="autocomplete-item w-100 text-start border-0 flex-column align-items-start"></button>');
                        $button.append($("<strong></strong>").text(place.displayName));
                        $button.append($('<span class="d-block small text-muted"></span>').text(place.formattedAddress || ""));
                        $button.on("click", () => selectGoogleDestination(place));
                        $list.append($button);
                    });
                    $list.append('<div class="small text-muted p-2">Results by Google Maps</div>');
                } catch (error) {
                    if (requestVersion !== worldwideRequestVersion) return;
                    console.error("Google Places search failed:", error);
                    $("#customAutocompleteList").text("Search failed. Check your API access and try again.").show();
                }
            });

            function selectGoogleDestination(place) {
                const id = "gplace-" + place.id.replace(/[^a-zA-Z0-9_-]/g, "");
                let destination = activeDestinations.find(item => item.id === id);
                if (!destination) {
                    destination = {
                        id,
                        name: place.displayName,
                        country: place.formattedAddress || "Location from Google Places",
                        category: "Cities",
                        lat: place.location.lat(),
                        lng: place.location.lng(),
                        image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80",
                        summary: "Location provided by Google Places. The image is illustrative.",
                        attractions: []
                    };
                    activeDestinations.unshift(destination);
                }
                $("#destinationSearchInput").val(destination.name);
                updateExternalSearchLinks("#externalCitySearch", destination.name);
                currentSearchQuery = destination.name;
                currentCategory = "All";
                $(".cat-pill").removeClass("active");
                $('.cat-pill[data-category="All"]').addClass("active");
                dismissSearchSuggestions();
                renderDestinations();
                focusMapOnDestination(destination);
                openDestinationModal(destination);
            }

            // Hide autocomplete when clicking outside
            $(document).on("click", function (e) {
                if (!$(e.target).closest(".search-box-wrapper").length) {
                    dismissSearchSuggestions();
                }
            });

            // ==================================================================
            // 5. RENDER DESTINATION CARDS & SYNC MAP PINS
            // ==================================================================
            function getFilteredDestinations() {
                if (window.WanderLustUtils) {
                    return window.WanderLustUtils.filterDestinations(
                        activeDestinations,
                        currentCategory,
                        currentSearchQuery
                    );
                }
                return activeDestinations;
            }

            function renderDestinations() {
                const filtered = getFilteredDestinations();
                const $grid = $("#destinationsGrid").empty();
                if ($grid.length === 0) {
                    updateMapMarkers(filtered);
                    return;
                }

                $("#resultsCountText").text(`Showing ${filtered.length} destination${filtered.length === 1 ? "" : "s"}`);

                if (filtered.length === 0) {
                    $("#emptyResultsBox").removeClass("d-none");
                } else {
                    $("#emptyResultsBox").addClass("d-none");
                }

                const visibleDestinations = document.body.dataset.page === "home"
                    ? filtered.slice(0, 3)
                    : filtered;

                visibleDestinations.forEach(dest => {
                    const isSaved = wishlist.some(item => item.id === dest.id);
                    const id = escapeHtml(dest.id);
                    const cardHtml = `
                        <div class="col-12 col-md-6">
                            <article class="destination-card" data-id="${id}">
                                <div class="card-img-wrapper">
                                    <img src="${escapeHtml(dest.image)}" alt="${escapeHtml(dest.id.startsWith("gplace-") ? "Illustrative travel image" : dest.name)}" onerror="this.onerror=null;this.src='assets/images/wanderlust-mark.svg'">
                                    <span class="card-category-badge">${escapeHtml(dest.category)}</span>
                                    <button class="btn-wishlist-float ${isSaved ? "saved" : ""}" data-id="${id}" title="${isSaved ? "Remove from Wishlist" : "Save to Wishlist"}">
                                        <i class="bi ${isSaved ? "bi-heart-fill" : "bi-heart"}"></i>
                                    </button>
                                </div>
                                <div class="p-3 p-xl-4 d-flex flex-column flex-grow-1">
                                    <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                                        <h5 class="fw-bold mb-0">${escapeHtml(dest.name)}</h5>
                                    </div>
                                    <p class="text-muted small mb-2">
                                        <i class="bi bi-geo-alt-fill text-danger me-1"></i>${escapeHtml(dest.country)}
                                    </p>
                                    <p class="small text-secondary mb-3 flex-grow-1 destination-description">
                                        ${escapeHtml(dest.summary)}
                                    </p>
                                    <div class="d-flex align-items-center justify-content-between pt-2 border-top">
                                        <div>
                                            <span class="text-muted small">Check current travel costs</span>
                                        </div>
                                        <div class="d-flex gap-2">
                                            <button class="btn btn-sm btn-outline-secondary rounded-pill px-2 btn-pin-focus" data-id="${id}" title="Locate on Map">
                                                <i class="bi bi-geo-alt"></i>
                                            </button>
                                            <button class="btn btn-sm btn-coral px-3 btn-view-details" data-id="${id}">
                                                Explore
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </div>
                    `;
                    $grid.append(cardHtml);
                });

                updateMapMarkers(filtered);
            }

            // Update Markers on either Leaflet or Google Maps
            function updateMapMarkers(destinations) {
                if (isGoogleMapsActive && googleMap) {
                    googleMarkers.forEach(m => m.setMap(null));
                    googleMarkers = [];
                    const bounds = new google.maps.LatLngBounds();

                    destinations.forEach(dest => {
                        const pos = { lat: dest.lat, lng: dest.lng };
                        const marker = new google.maps.Marker({
                            position: pos,
                            map: googleMap,
                            title: dest.name,
                            animation: google.maps.Animation.DROP
                        });

                        const infoWindow = new google.maps.InfoWindow({
                            content: `<div class="leaflet-popup-content">
                                        <strong>${escapeHtml(dest.name)}</strong><br>
                                        <span class="leaflet-popup-meta">${escapeHtml(dest.country)}</span>
                                      </div>`
                        });

                        marker.addListener("click", () => {
                            infoWindow.open(googleMap, marker);
                            openDestinationModal(dest);
                        });

                        googleMarkers.push(marker);
                        bounds.extend(pos);
                    });

                    if (destinations.length === 1) {
                        googleMap.setCenter({ lat: destinations[0].lat, lng: destinations[0].lng });
                        googleMap.setZoom(10);
                    } else if (destinations.length > 1) {
                        googleMap.fitBounds(bounds);
                    }
                } else if (leafletMap) {
                    Object.values(leafletMarkers).forEach(marker => {
                        if (leafletMarkerGroup) {
                            leafletMarkerGroup.removeLayer(marker);
                        } else {
                            leafletMap.removeLayer(marker);
                        }
                    });
                    leafletMarkers = {};
                    const latLngs = [];

                    destinations.forEach(dest => {
                        const shortName = dest.name.split("&")[0].trim();
                        const customIcon = L.divIcon({
                            className: "custom-leaflet-wrapper",
                            html: `<span class="custom-div-pin" id="pin-${dest.id}" aria-hidden="true"></span>`,
                            iconSize: [18, 18],
                            iconAnchor: [9, 9]
                        });

                        const marker = L.marker([dest.lat, dest.lng], {
                            icon: customIcon,
                            title: dest.name,
                            alt: dest.name,
                            riseOnHover: true
                        });
                        if (leafletMarkerGroup) {
                            leafletMarkerGroup.addLayer(marker);
                        } else {
                            marker.addTo(leafletMap);
                        }
                        marker.bindTooltip(escapeHtml(shortName), {
                            direction: "top",
                            offset: [0, -10],
                            opacity: 0.95
                        }).bindPopup(`
                                <div class="text-center p-1">
                                    <strong class="d-block">${escapeHtml(dest.name)}</strong>
                                    <span class="small text-muted">${escapeHtml(dest.country)}</span><br>
                                    <button class="btn btn-sm btn-coral mt-2 py-1 px-3 popup-explore-btn" data-id="${escapeHtml(dest.id)}">Details</button>
                                </div>
                            `);

                        leafletMarkers[dest.id] = marker;
                        latLngs.push([dest.lat, dest.lng]);
                    });

                    if (latLngs.length === 1) {
                        leafletMap.flyTo(latLngs[0], 9, { duration: 1.2 });
                    } else if (latLngs.length > 1) {
                        leafletMap.fitBounds(latLngs, { padding: [40, 40] });
                    }
                }
            }

            function focusMapOnDestination(dest) {
                if ($("#nearbyDestination").length) {
                    clearNearbyPlaces();
                    nearbyDestination = dest;
                    $("#nearbyDestination").text(`Selected: ${dest.name}`);
                    updateExternalSearchLinks("#externalNearbySearch", `${dest.name}, ${dest.country}`);
                    $("#externalNearbySearch").removeClass("d-none");
                    $("#nearbyStatus").text(isGoogleMapsActive
                        ? "Choose a place type and select Find."
                        : "Enable Google Maps and Places API (New) to search nearby.");
                }
                if (isGoogleMapsActive && googleMap) {
                    googleMap.panTo({ lat: dest.lat, lng: dest.lng });
                    googleMap.setZoom(11);
                } else if (leafletMap) {
                    const marker = leafletMarkers[dest.id];
                    if (marker) {
                        if (leafletMarkerGroup) {
                            leafletMarkerGroup.zoomToShowLayer(marker, () => marker.openPopup());
                        } else {
                            leafletMap.flyTo([dest.lat, dest.lng], 9, { duration: 1.2 });
                            setTimeout(() => marker.openPopup(), 600);
                        }
                    }
                }
            }

            function clearNearbyPlaces() {
                nearbyRequestVersion++;
                nearbyMarkers.forEach(marker => marker.setMap(null));
                nearbyMarkers = [];
                $("#nearbyResults").empty();
            }

            $("#nearbySearchBtn").on("click", async function () {
                if (!nearbyDestination) {
                    $("#nearbyStatus").text("Choose a destination and select View on Map first.");
                    return;
                }
                if (!isGoogleMapsActive || !googlePlaceClass || !googleMap) {
                    $("#nearbyStatus").text("Enable Google Maps and Places API (New) to search nearby.");
                    return;
                }
                const type = $("#nearbyType").val();
                if (!["tourist_attraction", "lodging", "restaurant"].includes(type)) {
                    $("#nearbyStatus").text("Choose a valid place type.");
                    return;
                }
                clearNearbyPlaces();
                const requestVersion = nearbyRequestVersion;
                const destination = nearbyDestination;
                $("#nearbyStatus").text(`Searching near ${destination.name}...`);
                try {
                    const { places } = await googlePlaceClass.searchNearby({
                        fields: ["displayName", "formattedAddress", "location"],
                        locationRestriction: {
                            center: { lat: destination.lat, lng: destination.lng },
                            radius: 5000
                        },
                        includedTypes: [type],
                        maxResultCount: 10
                    });
                    if (requestVersion !== nearbyRequestVersion) return;
                    const matches = places.filter(place => place.displayName && place.location);
                    if (!matches.length) {
                        $("#nearbyStatus").text("No nearby places found. Try another category.");
                        return;
                    }
                    const infoWindow = new google.maps.InfoWindow();
                    matches.forEach((place, index) => {
                        const marker = new google.maps.Marker({
                            map: googleMap,
                            position: place.location,
                            title: place.displayName,
                            label: String(index + 1)
                        });
                        const showPlace = () => {
                            const content = document.createElement("div");
                            content.textContent = place.displayName;
                            infoWindow.setContent(content);
                            infoWindow.open(googleMap, marker);
                            googleMap.panTo(place.location);
                        };
                        marker.addListener("click", showPlace);
                        nearbyMarkers.push(marker);
                        const $button = $('<button type="button" class="list-group-item list-group-item-action"></button>');
                        $button.append($("<strong></strong>").text(`${index + 1}. ${place.displayName}`));
                        if (place.formattedAddress) {
                            $button.append($('<span class="d-block small text-muted"></span>').text(place.formattedAddress));
                        }
                        $button.on("click", showPlace);
                        $("#nearbyResults").append($("<li></li>").append($button));
                    });
                    googleMap.setCenter({ lat: destination.lat, lng: destination.lng });
                    googleMap.setZoom(13);
                    $("#nearbyStatus").text(`${matches.length} places within 5 km of ${destination.name}. Results by Google Maps.`);
                } catch (error) {
                    if (requestVersion !== nearbyRequestVersion) return;
                    console.error("Google Places nearby search failed:", error);
                    $("#nearbyStatus").text("Nearby search failed. Check your Google Places API access and try again.");
                }
            });

            // ==================================================================
            // 6. DESTINATION DETAIL MODAL
            // ==================================================================
            function openDestinationModal(dest) {
                activeModalDestination = dest;
                $("#modalHeroImg").attr("src", dest.image);
                $("#modalHeroImg").attr("alt", dest.id.startsWith("gplace-") || dest.id.startsWith("osm-")
                    ? "Illustrative travel image" : dest.name);
                $("#modalCategoryBadge").text(dest.category);
                $("#modalTitle").text(dest.name);
                $("#modalLocation").text(dest.country);
                $("#modalDescription").text(dest.summary);
                $("#modalBestTime, #modalWeather, #modalBudget").text("Not available");

                const $attrList = $("#modalAttractionsList").empty();
                const attractions = dest.id.startsWith("gplace-") || dest.id.startsWith("osm-") || !Array.isArray(dest.attractions)
                    ? [] : dest.attractions;
                if (attractions.length) {
                    $attrList.append('<p class="small text-muted">Featured ideas; check current details before travelling.</p>');
                } else {
                    $attrList.append('<p class="small text-muted">Use nearby search on the Destinations page to find current places.</p>');
                }
                attractions.forEach(attr => {
                    $attrList.append(`
                        <div class="col-12 col-md-6">
                            <div class="attraction-chip d-flex align-items-center justify-content-between">
                                <div>
                                    <div class="fw-bold small text-dark">${escapeHtml(attr.name)}</div>
                                    <div class="text-muted attraction-type">${escapeHtml(attr.type)}</div>
                                </div>
                                <i class="bi bi-arrow-up-right-circle text-primary fs-5"></i>
                            </div>
                        </div>
                    `);
                });

                updateModalWishlistButton();
                const detailModal = new bootstrap.Modal(document.getElementById("destinationDetailModal"));
                detailModal.show();
            }

            function updateModalWishlistButton() {
                if (!activeModalDestination) return;
                const isSaved = wishlist.some(item => item.id === activeModalDestination.id);
                const $btn = $("#modalWishlistBtn");
                const googleResult = activeModalDestination.id.startsWith("gplace-");
                $btn.prop("disabled", googleResult && !isSaved);
                $("#googleSaveNotice").remove();
                if (googleResult && !isSaved) {
                    $btn.before('<span class="small text-muted" id="googleSaveNotice">Google search results cannot be saved in this browser.</span>');
                }
                if (isSaved) {
                    $btn.html('<i class="bi bi-heart-fill me-1"></i> Saved in Wishlist');
                } else {
                    $btn.html('<i class="bi bi-heart me-1"></i> Save to Wishlist');
                }
            }

            // ==================================================================
            // 7. WISHLIST MANAGEMENT (LOCALSTORAGE)
            // ==================================================================
            function toggleWishlist(destId) {
                const dest = activeDestinations.find(d => d.id === destId) || wishlist.find(d => d.id === destId);
                if (!dest) return;

                const index = wishlist.findIndex(item => item.id === destId);
                if (index < 0 && dest.id.startsWith("gplace-")) {
                    showToast("Google search results cannot be saved in this browser.");
                    return;
                }
                if (index > -1) {
                    wishlist.splice(index, 1);
                    showToast(`Removed ${dest.name} from your wishlist.`);
                } else {
                    wishlist.push(dest);
                    showToast(`Saved ${dest.name} to your wishlist!`);
                }

                localStorage.setItem("wanderlust_wishlist", JSON.stringify(wishlist));
                updateWishlistUI();
                updateModalWishlistButton();
                renderDestinations();
                renderWishlistPage();
            }

            function updateWishlistUI() {
                $("#wishlistCountBadge").text(wishlist.length);
                const $container = $("#wishlistItemsContainer").empty();

                if (wishlist.length === 0) {
                    $container.html(`
                        <div class="text-center py-5 text-muted">
                            <i class="bi bi-heart display-5 opacity-50"></i>
                            <p class="mt-3 mb-0 fw-semibold">Your wishlist is empty</p>
                            <p class="small">Tap the heart icon on any destination to save it for later.</p>
                        </div>
                    `);
                    return;
                }

                wishlist.forEach(item => {
                    $container.append(`
                        <div class="card mb-3 border-0 shadow-sm rounded-4 overflow-hidden">
                            <div class="row g-0 align-items-center">
                                <div class="col-4">
                                    <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.id.startsWith("gplace-") || item.id.startsWith("osm-") ? "Illustrative travel image" : item.name)}" class="img-fluid wishlist-image">
                                </div>
                                <div class="col-8">
                                    <div class="card-body py-2 px-3">
                                        <div class="d-flex justify-content-between align-items-start">
                                            <h6 class="fw-bold mb-0 small">${escapeHtml(item.name)}</h6>
                                            <button class="btn btn-sm text-danger p-0 btn-remove-wishlist" data-id="${escapeHtml(item.id)}" title="Remove">
                                                <i class="bi bi-trash"></i>
                                            </button>
                                        </div>
                                        <div class="text-muted attraction-type">${escapeHtml(item.country)}</div>
                                        <div class="d-flex justify-content-between align-items-center mt-1">
                                            <button class="btn btn-link btn-sm p-0 text-decoration-none fw-semibold btn-wishlist-view text-primary-teal wishlist-view-link" data-id="${escapeHtml(item.id)}">
                                                View &rarr;
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `);
                });
            }

            function renderWishlistPage() {
                const $grid = $("#wishlistGrid").empty();
                if ($grid.length === 0) return;

                $("#wishlistPageCount").text(`${wishlist.length} saved destination${wishlist.length === 1 ? "" : "s"}`);

                if (wishlist.length === 0) {
                    $("#wishlistEmptyState").removeClass("d-none");
                    return;
                }

                $("#wishlistEmptyState").addClass("d-none");
                wishlist.forEach(item => {
                    $grid.append(`
                        <div class="col-12 col-md-6 col-lg-4">
                            <article class="destination-card" data-id="${escapeHtml(item.id)}">
                                <div class="card-img-wrapper">
                                    <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.id.startsWith("gplace-") || item.id.startsWith("osm-") ? "Illustrative travel image" : item.name)}" onerror="this.onerror=null;this.src='assets/images/wanderlust-mark.svg'">
                                    <span class="card-category-badge">${escapeHtml(item.category)}</span>
                                    <button class="btn-wishlist-float saved btn-remove-wishlist" data-id="${escapeHtml(item.id)}" title="Remove from Wishlist">
                                        <i class="bi bi-heart-fill"></i>
                                    </button>
                                </div>
                                <div class="p-3 p-xl-4 d-flex flex-column flex-grow-1">
                                    <h5 class="fw-bold mb-1">${escapeHtml(item.name)}</h5>
                                    <p class="text-muted small mb-3"><i class="bi bi-geo-alt-fill text-danger me-1"></i>${escapeHtml(item.country)}</p>
                                    <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                                        <span class="text-muted small">Check current travel costs</span>
                                        <button class="btn btn-sm btn-coral px-3 btn-wishlist-view" data-id="${escapeHtml(item.id)}">View</button>
                                    </div>
                                </div>
                            </article>
                        </div>
                    `);
                });
            }

            // ==================================================================
            // 8. EVENT LISTENERS (jQuery Delegated & Direct)
            // ==================================================================

            // Category Filter Pills
            $("#categoryFilterContainer").on("click", ".cat-pill", function () {
                $(".cat-pill").removeClass("active");
                $(this).addClass("active");
                currentCategory = $(this).data("category");
                renderDestinations();
            });

            // Search Form Submit
            $("#destinationSearchForm").on("submit", function (e) {
                e.preventDefault();
                dismissSearchSuggestions();
                currentSearchQuery = $("#destinationSearchInput").val().trim();
                renderDestinations();
                const results = document.getElementById("destinationList");
                const navigation = document.querySelector(".navbar-travel");
                const categories = document.querySelector(".category-bar");
                if (results && navigation && categories) {
                    const top = results.getBoundingClientRect().top + window.scrollY -
                        navigation.offsetHeight - categories.offsetHeight - 16;
                    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
                }
            });

            // Reset Search & Filters
            $("#resetSearchBtn, #emptyResetBtn").on("click", function () {
                $("#destinationSearchInput").val("");
                updateExternalSearchLinks("#externalCitySearch", "");
                dismissSearchSuggestions();
                currentSearchQuery = "";
                currentCategory = "All";
                clearNearbyPlaces();
                nearbyDestination = null;
                $("#externalNearbySearch").addClass("d-none");
                $("#nearbyDestination").text("Choose a destination and select View on Map.");
                $("#nearbyStatus").text("Nearby search requires Google Maps and Places API (New).");
                $(".cat-pill").removeClass("active");
                $('.cat-pill[data-category="All"]').addClass("active");
                renderDestinations();
                showToast("Search and filters reset.");
            });

            // Card Hover -> Highlight Map Pin
            $("#destinationsGrid").on("mouseenter", ".destination-card", function () {
                const id = $(this).data("id");
                $(`#pin-${id}`).addClass("active-pin");
            }).on("mouseleave", ".destination-card", function () {
                const id = $(this).data("id");
                $(`#pin-${id}`).removeClass("active-pin");
            });

            // Card Buttons: View Details, Focus Pin, Toggle Wishlist
            $("#destinationsGrid").on("click", ".btn-view-details", function () {
                const id = $(this).data("id");
                const dest = activeDestinations.find(d => d.id === id);
                if (dest) openDestinationModal(dest);
            });

            $("#destinationsGrid").on("click", ".btn-pin-focus", function () {
                const id = $(this).data("id");
                const dest = activeDestinations.find(d => d.id === id);
                if (dest) {
                    focusMapOnDestination(dest);
                    if ($(window).width() < 992) {
                        $("html, body").animate({ scrollTop: $(".map-sticky-container").offset().top - 80 }, 400);
                    }
                }
            });

            $("#destinationsGrid").on("click", ".btn-wishlist-float", function (e) {
                e.stopPropagation();
                toggleWishlist($(this).data("id"));
            });

            // Leaflet Popup Details Button
            $(document).on("click", ".popup-explore-btn", function () {
                const id = $(this).data("id");
                const dest = activeDestinations.find(d => d.id === id);
                if (dest) openDestinationModal(dest);
            });

            // Modal Buttons
            $("#modalWishlistBtn").on("click", function () {
                if (activeModalDestination) {
                    toggleWishlist(activeModalDestination.id);
                }
            });

            $("#modalFlyToMapBtn").on("click", function () {
                if (activeModalDestination) {
                    focusMapOnDestination(activeModalDestination);
                }
            });

            // Wishlist Drawer Actions
            $("#wishlistItemsContainer").on("click", ".btn-remove-wishlist", function () {
                toggleWishlist($(this).data("id"));
            });

            $("#wishlistGrid").on("click", ".btn-remove-wishlist", function () {
                toggleWishlist($(this).data("id"));
            });

            $("#wishlistItemsContainer").on("click", ".btn-wishlist-view", function () {
                const id = $(this).data("id");
                const dest = activeDestinations.find(d => d.id === id) || wishlist.find(d => d.id === id);
                const offcanvasEl = document.getElementById("wishlistDrawer");
                const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasEl);
                if (offcanvasInstance) offcanvasInstance.hide();
                if (dest) openDestinationModal(dest);
            });

            $("#wishlistGrid").on("click", ".btn-wishlist-view", function () {
                const id = $(this).data("id");
                const dest = wishlist.find(d => d.id === id);
                if (dest) openDestinationModal(dest);
            });

            $("#clearWishlistBtn").on("click", function () {
                wishlist = [];
                localStorage.setItem("wanderlust_wishlist", JSON.stringify(wishlist));
                updateWishlistUI();
                renderDestinations();
                renderWishlistPage();
                showToast("Wishlist cleared.");
            });

            // Google Maps API Key Configuration Modal
            $("#saveApiKeyBtn").on("click", function () {
                const key = $("#googleApiKeyInput").val().trim();
                const modalEl = document.getElementById("apiSettingsModal");
                const modalInstance = bootstrap.Modal.getInstance(modalEl);

                if (key) {
                    googleApiKey = key;
                    localStorage.setItem("wanderlust_google_api_key", key);
                    if (modalInstance) modalInstance.hide();
                    if ($("#interactiveMap").length) {
                        loadGoogleMapsScript(key);
                    } else {
                        showToast("API key saved. Open Destinations to use Google Maps.");
                    }
                } else {
                    showToast("Please enter a valid Google Maps API key or click 'Use Demo Mode'.");
                }
            });

            $("#clearApiKeyBtn").on("click", function () {
                googleApiKey = "";
                localStorage.removeItem("wanderlust_google_api_key");
                $("#googleApiKeyInput").val("");
                const modalEl = document.getElementById("apiSettingsModal");
                const modalInstance = bootstrap.Modal.getInstance(modalEl);
                if (modalInstance) modalInstance.hide();
                initLeafletMap();
                renderDestinations();
                showToast("Switched to Demo Map Mode (OpenStreetMap).");
            });

            // Boot the application
            initApp();
        });
