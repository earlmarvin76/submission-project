/**
         * WanderLust Holiday Destination Explorer
         * Architecture:
         * 1. Curated Holiday Dataset with rich metadata (coordinates, attractions, weather, budget).
         * 2. Dual Mapping & Places Engine:
         *    - Mode A (Default / Out-of-the-box): Leaflet + OpenStreetMap + Nominatim Geocoding API + Curated Data.
         *    - Mode B (Google API Key Active): Live Google Maps JS API + Google Places Autocomplete + Places Details/Photos.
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
            let googlePlacesService = null;
            let activeModalDestination = null;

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
                isGoogleMapsActive = false;
                $("#apiStatusLabel").text("Demo Map Mode");
                $("#mapEngineBadge").html('<i class="bi bi-geo-alt-fill text-warning me-1"></i> Interactive Map (OpenStreetMap + Curated Places)');
                if ($("#interactiveMap").length === 0) return;

                if (leafletMap) {
                    leafletMap.remove();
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
                window.onGoogleMapsReady = function () {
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

                    googlePlacesService = new google.maps.places.PlacesService(googleMap);
                    initGooglePlacesAutocomplete();
                    renderDestinations();
                    showToast("Google Maps & Places API connected!");
                };

                // Handle invalid API key auth failure gracefully
                window.gm_authFailure = function () {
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
                document.head.appendChild(script);
            }

            // Setup Google Places Autocomplete on Hero Input
            function initGooglePlacesAutocomplete() {
                const input = document.getElementById("destinationSearchInput");
                if (!input || !google.maps.places) return;
                const autocomplete = new google.maps.places.Autocomplete(input, {
                    types: ["(regions)"]
                });

                autocomplete.addListener("place_changed", function () {
                    const place = autocomplete.getPlace();
                    if (!place.geometry || !place.geometry.location) {
                        return;
                    }
                    fetchGooglePlaceHolidayDetails(place);
                });
            }

            // Fetch Live Google Place Details + Nearby Attractions when user selects a Google Place
            function fetchGooglePlaceHolidayDetails(place) {
                $("#loadingSpinner").removeClass("d-none");
                const lat = place.geometry.location.lat();
                const lng = place.geometry.location.lng();
                const photoUrl = (place.photos && place.photos.length > 0)
                    ? place.photos[0].getUrl({ maxWidth: 900 })
                    : "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80";

                // Search nearby tourist attractions via Google Places Nearby Search
                const request = {
                    location: place.geometry.location,
                    radius: 15000,
                    type: "tourist_attraction"
                };

                googlePlacesService.nearbySearch(request, function (results, status) {
                    $("#loadingSpinner").addClass("d-none");

                    let attractionsList = [];
                    if (status === google.maps.places.PlacesServiceStatus.OK && results) {
                        attractionsList = results.slice(0, 4).map(item => ({
                            name: item.name,
                            type: item.rating ? `Rated ${item.rating} ★ • Attraction` : "Top Local Attraction"
                        }));
                    } else {
                        attractionsList = [
                            { name: `${place.name} Historic Center`, type: "City Sightseeing" },
                            { name: `${place.name} Scenic Viewpoint`, type: "Landmark" }
                        ];
                    }

                    const newGoogleDest = {
                        id: "gplace-" + (place.place_id || Date.now()),
                        name: place.name,
                        country: place.formatted_address || "Explore Destination",
                        category: currentCategory !== "All" ? currentCategory : "Cities",
                        lat: lat,
                        lng: lng,
                        rating: place.rating || 4.8,
                        reviews: place.user_ratings_total || 850,
                        budget: "$160 – $290 / day",
                        bestTime: "Spring & Autumn",
                        weather: "22°C • Seasonal Forecast",
                        image: photoUrl,
                        summary: `Discover ${place.name} (${place.formatted_address || ""}) with live Google Places insights, top-rated local attractions, and interactive map navigation.`,
                        attractions: attractionsList
                    };

                    // Prepend if not already in list
                    if (!activeDestinations.some(d => d.id === newGoogleDest.id)) {
                        activeDestinations.unshift(newGoogleDest);
                    }
                    currentSearchQuery = "";
                    renderDestinations();
                    focusMapOnDestination(newGoogleDest);
                    openDestinationModal(newGoogleDest);
                });
            }

            // ==================================================================
            // 4. NOMINATIM / OPENSTREETMAP LIVE SEARCH (WHEN IN DEMO MODE)
            // ==================================================================
            let searchDebounceTimer = null;
            let searchRequestVersion = 0;

            function dismissSearchSuggestions() {
                clearTimeout(searchDebounceTimer);
                searchRequestVersion++;
                $("#customAutocompleteList").hide().empty();
            }

            $("#destinationSearchInput").on("input", function () {
                const query = $(this).val().trim();
                currentSearchQuery = query;
                dismissSearchSuggestions();
                const requestVersion = searchRequestVersion;

                // If Google Maps Autocomplete is active, Google handles dropdown
                if (isGoogleMapsActive) {
                    renderDestinations();
                    return;
                }

                if (query.length < 2) {
                    renderDestinations();
                    return;
                }

                // Filter curated matches immediately + query OpenStreetMap Nominatim for global cities
                searchDebounceTimer = setTimeout(function () {
                    const localMatches = curatedDestinations.filter(d =>
                        d.name.toLowerCase().includes(query.toLowerCase()) ||
                        d.country.toLowerCase().includes(query.toLowerCase())
                    );

                    $.ajax({
                        url: "https://nominatim.openstreetmap.org/search",
                        data: {
                            q: query,
                            format: "json",
                            addressdetails: 1,
                            limit: 5,
                            featuretype: "city"
                        },
                        success: function (osmResults) {
                            if (requestVersion === searchRequestVersion) {
                                renderCustomAutocomplete(localMatches, osmResults);
                            }
                        },
                        error: function () {
                            if (requestVersion === searchRequestVersion) {
                                renderCustomAutocomplete(localMatches, []);
                            }
                        }
                    });
                }, 300);

                renderDestinations();
            });

            function renderCustomAutocomplete(localMatches, osmResults) {
                const $list = $("#customAutocompleteList").empty();

                if (localMatches.length === 0 && osmResults.length === 0) {
                    $list.hide();
                    return;
                }

                // Curated Featured Matches
                localMatches.forEach(dest => {
                    const $item = $(`
                        <div class="autocomplete-item">
                            <div>
                                <div class="fw-bold"><i class="bi bi-stars text-warning me-2"></i>${dest.name}</div>
                                <div class="small text-muted">${dest.country} • ${dest.category}</div>
                            </div>
                            <span class="badge bg-light text-dark border">Featured</span>
                        </div>
                    `);
                    $item.on("click", function () {
                        $("#destinationSearchInput").val(dest.name);
                        currentSearchQuery = dest.name;
                        dismissSearchSuggestions();
                        renderDestinations();
                        focusMapOnDestination(dest);
                    });
                    $list.append($item);
                });

                // Live OpenStreetMap Global Place Matches
                osmResults.forEach(place => {
                    const displayName = place.name || place.display_name.split(",")[0];
                    const country = (place.address && place.address.country) ? place.address.country : place.display_name;
                    const $item = $(`
                        <div class="autocomplete-item">
                            <div>
                                <div class="fw-bold"><i class="bi bi-geo-alt text-primary me-2"></i>${displayName}</div>
                                <div class="small text-muted text-truncate place-display-name">${place.display_name}</div>
                            </div>
                            <span class="badge bg-primary-subtle text-primary">Explore Place</span>
                        </div>
                    `);
                    $item.on("click", function () {
                        $("#destinationSearchInput").val(displayName);
                        dismissSearchSuggestions();
                        addAndFocusOsmDestination(displayName, country, parseFloat(place.lat), parseFloat(place.lon));
                    });
                    $list.append($item);
                });

                $list.show();
            }

            // Create a rich destination card dynamically when user picks a global city from Nominatim
            function addAndFocusOsmDestination(cityName, countryName, lat, lng) {
                const newId = "osm-" + cityName.toLowerCase().replace(/[^a-z0-9]/g, "-");
                let existing = activeDestinations.find(d => d.id === newId);

                if (!existing) {
                    existing = {
                        id: newId,
                        name: cityName,
                        country: countryName,
                        category: currentCategory !== "All" ? currentCategory : "Cities",
                        lat: lat,
                        lng: lng,
                        rating: 4.8,
                        reviews: 1120,
                        budget: "$150 – $270 / day",
                        bestTime: "April – October",
                        weather: "21°C • Partly Sunny",
                        image: `https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80`,
                        summary: `Explore ${cityName} in ${countryName}. Discover historic districts, local culinary specialties, scenic viewpoints, and curated day excursions.`,
                        attractions: [
                            { name: `${cityName} Old Town & Central Square`, type: "Cultural Walk" },
                            { name: `${cityName} Panoramic Lookout`, type: "Scenic Vista" },
                            { name: `National Museum & Heritage Quarter`, type: "History & Art" },
                            { name: `Local Artisan Food Market`, type: "Culinary Experience" }
                        ]
                    };
                    activeDestinations.unshift(existing);
                }

                currentSearchQuery = cityName;
                renderDestinations();
                focusMapOnDestination(existing);
                openDestinationModal(existing);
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
                    const cardHtml = `
                        <div class="col-12 col-md-6">
                            <article class="destination-card" data-id="${dest.id}">
                                <div class="card-img-wrapper">
                                    <img src="${dest.image}" alt="${dest.name}" onerror="this.src='https://placehold.co/800x500/0F4C5C/FFFFFF?text=${encodeURIComponent(dest.name)}'">
                                    <span class="card-category-badge">${dest.category}</span>
                                    <button class="btn-wishlist-float ${isSaved ? "saved" : ""}" data-id="${dest.id}" title="${isSaved ? "Remove from Wishlist" : "Save to Wishlist"}">
                                        <i class="bi ${isSaved ? "bi-heart-fill" : "bi-heart"}"></i>
                                    </button>
                                </div>
                                <div class="p-3 p-xl-4 d-flex flex-column flex-grow-1">
                                    <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                                        <h5 class="fw-bold mb-0">${dest.name}</h5>
                                        <span class="rating-pill flex-shrink-0">
                                            <i class="bi bi-star-fill text-warning me-1"></i>${dest.rating}
                                        </span>
                                    </div>
                                    <p class="text-muted small mb-2">
                                        <i class="bi bi-geo-alt-fill text-danger me-1"></i>${dest.country}
                                    </p>
                                    <p class="small text-secondary mb-3 flex-grow-1 destination-description">
                                        ${dest.summary}
                                    </p>
                                    <div class="d-flex align-items-center justify-content-between pt-2 border-top">
                                        <div>
                                            <span class="text-muted d-block budget-label">EST. BUDGET</span>
                                            <span class="fw-bold small text-primary-teal">${dest.budget}</span>
                                        </div>
                                        <div class="d-flex gap-2">
                                            <button class="btn btn-sm btn-outline-secondary rounded-pill px-2 btn-pin-focus" data-id="${dest.id}" title="Locate on Map">
                                                <i class="bi bi-geo-alt"></i>
                                            </button>
                                            <button class="btn btn-sm btn-coral px-3 btn-view-details" data-id="${dest.id}">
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
                                        <strong>${dest.name}</strong><br>
                                        <span class="leaflet-popup-meta">${dest.country} • ★ ${dest.rating}</span>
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
                        marker.bindTooltip(shortName, {
                            direction: "top",
                            offset: [0, -10],
                            opacity: 0.95
                        }).bindPopup(`
                                <div class="text-center p-1">
                                    <strong class="d-block">${dest.name}</strong>
                                    <span class="small text-muted">${dest.country} • ★ ${dest.rating}</span><br>
                                    <button class="btn btn-sm btn-coral mt-2 py-1 px-3 popup-explore-btn" data-id="${dest.id}">Details</button>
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

            // ==================================================================
            // 6. DESTINATION DETAIL MODAL
            // ==================================================================
            function openDestinationModal(dest) {
                activeModalDestination = dest;
                $("#modalHeroImg").attr("src", dest.image);
                $("#modalCategoryBadge").text(dest.category);
                $("#modalTitle").text(dest.name);
                $("#modalLocation").html(`<i class="bi bi-geo-alt-fill me-1"></i>${dest.country}`);
                $("#modalRating").text(dest.rating);
                $("#modalReviewsCount").text(`(${dest.reviews.toLocaleString()} reviews)`);
                $("#modalDescription").text(dest.summary);
                $("#modalBestTime").text(dest.bestTime);
                $("#modalWeather").text(dest.weather);
                $("#modalBudget").text(dest.budget);

                const $attrList = $("#modalAttractionsList").empty();
                dest.attractions.forEach(attr => {
                    $attrList.append(`
                        <div class="col-12 col-md-6">
                            <div class="attraction-chip d-flex align-items-center justify-content-between">
                                <div>
                                    <div class="fw-bold small text-dark">${attr.name}</div>
                                    <div class="text-muted attraction-type">${attr.type}</div>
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
                                    <img src="${item.image}" alt="${item.name}" class="img-fluid wishlist-image">
                                </div>
                                <div class="col-8">
                                    <div class="card-body py-2 px-3">
                                        <div class="d-flex justify-content-between align-items-start">
                                            <h6 class="fw-bold mb-0 small">${item.name}</h6>
                                            <button class="btn btn-sm text-danger p-0 btn-remove-wishlist" data-id="${item.id}" title="Remove">
                                                <i class="bi bi-trash"></i>
                                            </button>
                                        </div>
                                        <div class="text-muted attraction-type">${item.country}</div>
                                        <div class="d-flex justify-content-between align-items-center mt-1">
                                            <span class="badge bg-light text-dark border wishlist-budget">${item.budget}</span>
                                            <button class="btn btn-link btn-sm p-0 text-decoration-none fw-semibold btn-wishlist-view text-primary-teal wishlist-view-link" data-id="${item.id}">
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
                            <article class="destination-card" data-id="${item.id}">
                                <div class="card-img-wrapper">
                                    <img src="${item.image}" alt="${item.name}" onerror="this.src='https://placehold.co/800x500/0F4C5C/FFFFFF?text=${encodeURIComponent(item.name)}'">
                                    <span class="card-category-badge">${item.category}</span>
                                    <button class="btn-wishlist-float saved btn-remove-wishlist" data-id="${item.id}" title="Remove from Wishlist">
                                        <i class="bi bi-heart-fill"></i>
                                    </button>
                                </div>
                                <div class="p-3 p-xl-4 d-flex flex-column flex-grow-1">
                                    <h5 class="fw-bold mb-1">${item.name}</h5>
                                    <p class="text-muted small mb-3"><i class="bi bi-geo-alt-fill text-danger me-1"></i>${item.country}</p>
                                    <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                                        <span class="fw-bold small text-primary-teal">${item.budget}</span>
                                        <button class="btn btn-sm btn-coral px-3 btn-wishlist-view" data-id="${item.id}">View</button>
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
                const results = document.getElementById("destinationResults");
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
                dismissSearchSuggestions();
                currentSearchQuery = "";
                currentCategory = "All";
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
                    loadGoogleMapsScript(key);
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
