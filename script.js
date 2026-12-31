const navButtons = document.querySelectorAll("[data-view]");
const views = document.querySelectorAll(".view");
const themeBtn = document.querySelector("#theme-btn");
const refreshBtn = document.querySelector("#refresh-btn");
const loadingIndicator = document.querySelector("#loading-indicator");
const headerDestination = document.querySelector("#header-destination");

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const searchStatus = document.querySelector("#search-status");
const resultsList = document.querySelector("#results-list");

const destinationSection = document.querySelector("#destination-section");
const destinationName = document.querySelector("#destination-name");
const destinationMeta = document.querySelector("#destination-meta");
const weatherStatus = document.querySelector("#weather-status");
const retryWeatherBtn = document.querySelector("#retry-weather");
const currentWeather = document.querySelector("#current-weather");
const forecastGrid = document.querySelector("#forecast-grid");

const convertForm = document.querySelector("#convert-form");
const convertAmount = document.querySelector("#convert-amount");
const convertFrom = document.querySelector("#convert-from");
const convertTo = document.querySelector("#convert-to");
const convertBtn = document.querySelector("#convert-btn");
const convertStatus = document.querySelector("#convert-status");
const convertResult = document.querySelector("#convert-result");

const budgetInput = document.querySelector("#budget-input");
const budgetStatus = document.querySelector("#budget-status");
const barFill = document.querySelector("#bar-fill");

const filterDate = document.querySelector("#filter-date");
const filterCategory = document.querySelector("#filter-category");
const clearFiltersBtn = document.querySelector("#clear-filters");
const addActivityBtn = document.querySelector("#add-activity-btn");
const activityCount = document.querySelector("#activity-count");
const itineraryEmpty = document.querySelector("#itinerary-empty");
const activityList = document.querySelector("#activity-list");

const tripNameInput = document.querySelector("#trip-name");
const saveTripBtn = document.querySelector("#save-trip-btn");
const tripStatus = document.querySelector("#trip-status");
const tripHeading = document.querySelector("#trip-heading");
const saveCopyBtn = document.querySelector("#save-copy-btn");
const newTripBtn = document.querySelector("#new-trip-btn");
const tripsList = document.querySelector("#trips-list");
const tripsEmpty = document.querySelector("#trips-empty");

const modal = document.querySelector("#activity-modal");
const modalTitle = document.querySelector("#modal-title");
const activityForm = document.querySelector("#activity-form");
const activityError = document.querySelector("#activity-error");
const cancelModalBtn = document.querySelector("#cancel-modal-btn");

const dashboardEmpty = document.querySelector("#dashboard-empty");
const goSearchBtn = document.querySelector("#go-search");
const builder = document.querySelector("#builder");
const dashboardSlot = document.querySelector("#dashboard-slot");
const itinerarySlot = document.querySelector("#itinerary-slot");

const tripStartInput = document.querySelector("#trip-start");
const tripEndInput = document.querySelector("#trip-end");
const tripDatesStatus = document.querySelector("#trip-dates-status");

const compareAmount = document.querySelector("#compare-amount");
const compareCurrencyLabel = document.querySelector("#compare-currency-label");
const compareBtn = document.querySelector("#compare-btn");
const compareStatus = document.querySelector("#compare-status");
const compareTableCard = document.querySelector("#compare-table-card");
const compareTable = document.querySelector("#compare-table");

const settingCurrency = document.querySelector("#setting-currency");
const clearDataBtn = document.querySelector("#clear-data-btn");
const settingsStatus = document.querySelector("#settings-status");



let state = {
    destination: null,
    weather: null,
    budget: 0,
    activities: [],
    trips: [],
    activeTripId: null,
    tripStart: "",
    tripEnd: "",
    homeCurrency: "INR",
    compare: { a: newSide(), b: newSide() },
    results: [],
    editingId: null
};

let searchTimer = null;
let latestQuery = "";

const weatherLabels = {
    0: "Clear sky", 1: "Mostly clear", 2: "Partly cloudy", 3: "Overcast",
    45: "Fog", 48: "Fog", 51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle",
    61: "Light rain", 63: "Rain", 65: "Heavy rain", 71: "Light snow", 73: "Snow",
    75: "Heavy snow", 80: "Rain showers", 81: "Rain showers", 82: "Heavy showers",
    95: "Thunderstorm", 96: "Thunderstorm", 99: "Thunderstorm"
};

const weatherIcons = {
    0: "☀️", 1: "🌤️", 2: "⛅", 3: "☁️", 45: "🌫️", 48: "🌫️",
    51: "🌦️", 53: "🌦️", 55: "🌧️", 61: "🌧️", 63: "🌧️", 65: "🌧️",
    71: "🌨️", 73: "🌨️", 75: "❄️", 80: "🌦️", 81: "🌧️", 82: "⛈️",
    95: "⛈️", 96: "⛈️", 99: "⛈️"
};


function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.classList.add(className);
    if (text !== undefined) el.textContent = text;
    return el;
}

function setStatus(element, message, isError) {
    element.textContent = message;
    if (isError) {
        element.classList.add("error");
    } else {
        element.classList.remove("error");
    }
}



function saveStorage() {
    const data = {
        destination: state.destination,
        budget: state.budget,
        activities: state.activities,
        trips: state.trips,
        activeTripId: state.activeTripId,
        tripStart: state.tripStart,
        tripEnd: state.tripEnd
    };
    localStorage.setItem("tripwise", JSON.stringify(data));
}

function loadStorage() {
    try {
        const saved = JSON.parse(localStorage.getItem("tripwise"));
        if (saved) {
            state.destination = saved.destination || null;
            state.budget = Number(saved.budget) || 0;
            state.activities = saved.activities || [];
            state.trips = saved.trips || [];
            state.activeTripId = saved.activeTripId || null;
            state.tripStart = saved.tripStart || "";
            state.tripEnd = saved.tripEnd || "";
            // forget the active trip if it no longer exists
            if (!state.trips.find((t) => t.id === state.activeTripId)) state.activeTripId = null;
        }
    } catch (error) {
        console.error("Saved data was corrupted and has been cleared.", error);
        localStorage.removeItem("tripwise");
    }
}

function applyTheme(theme) {
    document.body.dataset.theme = theme;
    themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    localStorage.setItem("tripwise-theme", theme);
}



function showView(name) {
    // the same itinerary builder is shown on the dashboard and on the itinerary page
    if (name === "dashboard") dashboardSlot.appendChild(builder);
    if (name === "itinerary") itinerarySlot.appendChild(builder);
    views.forEach((view) => {
        view.hidden = view.id !== name + "-view";
    });
    navButtons.forEach((button) => {
        if (button.dataset.view === name) {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }
    });
}

navButtons.forEach((button) => {
    button.addEventListener("click", () => {
        showView(button.dataset.view);
        if (button.dataset.view === "search") searchInput.focus();
    });
});

goSearchBtn.addEventListener("click", () => {
    showView("search");
    searchInput.focus();
});

themeBtn.addEventListener("click", () => {
    applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark");
});



function newSide() {
    return { destination: null, weather: null, converted: null, currency: "" };
}

function makeDestination(place) {
    return {
        name: place.name,
        country: place.country,
        countryCode: place.country_code || "",
        region: place.admin1 || "",
        latitude: place.latitude,
        longitude: place.longitude,
        timezone: place.timezone,
        population: place.population || null
    };
}

async function fetchPlaces(query) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=6&language=en&format=json`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Search request failed");
    const data = await response.json();
    return data.results || [];
}

async function fetchWeather(d) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${d.latitude}&longitude=${d.longitude}`
        + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m"
        + "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset"
        + "&timezone=auto&forecast_days=7";
    const response = await fetch(url);
    if (!response.ok) throw new Error("Weather request failed");
    return await response.json();
}

async function fetchRate(from, to) {
    const response = await fetch(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`);
    if (!response.ok) throw new Error("Currency request failed");
    return await response.json();
}



async function searchCities(query) {
    latestQuery = query;
    resultsList.innerHTML = "";

    if (query.length < 2) {
        setStatus(searchStatus, "Please type at least two characters.", true);
        return;
    }

    setStatus(searchStatus, "Searching destinations...", false);
    loadingIndicator.hidden = false;

    try {
        const places = await fetchPlaces(query);


        if (query !== latestQuery) return;

        state.results = places;
        if (state.results.length === 0) {
            setStatus(searchStatus, "No destinations found for \"" + query + "\".", false);
            return;
        }
        setStatus(searchStatus, "Select a destination:", false);
        renderResults();
    } catch (error) {
        setStatus(searchStatus, "Search failed. Check your connection and try again.", true);
    } finally {
        loadingIndicator.hidden = true;
    }
}

function renderResults() {
    resultsList.innerHTML = "";
    state.results.forEach((place, index) => {
        const button = makeEl("button", "result-card");
        button.type = "button";
        button.dataset.index = index;
        button.textContent = place.name + ", " + (place.admin1 ? place.admin1 + ", " : "") + place.country;
        resultsList.appendChild(button);
    });
}

// debounce: wait until the user stops typing
searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        searchCities(searchInput.value.trim());
    }, 500);
});

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearTimeout(searchTimer);
    searchCities(searchInput.value.trim());
});


resultsList.addEventListener("click", (event) => {
    if (event.target.dataset.index === undefined) return;
    const place = state.results[Number(event.target.dataset.index)];

    state.destination = makeDestination(place);
    state.weather = null;
    state.results = [];
    resultsList.innerHTML = "";
    setStatus(searchStatus, "", false);
    searchInput.value = "";

    saveStorage();
    renderDestination();
    loadWeather();
    showView("dashboard");
});



function renderDestination() {
    const d = state.destination;
    dashboardEmpty.hidden = d !== null;
    if (d === null) {
        destinationSection.hidden = true;
        headerDestination.textContent = "No destination selected";
        return;
    }
    destinationSection.hidden = false;
    destinationName.textContent = d.name + ", " + d.country;
    headerDestination.textContent = "Destination: " + d.name + ", " + d.country;

    let meta = (d.region ? d.region + " | " : "") + "Timezone: " + d.timezone;
    meta += " | Coordinates: " + d.latitude + ", " + d.longitude;
    if (d.population) meta += " | Population: " + d.population;
    destinationMeta.textContent = meta;
}

async function loadWeather() {
    if (state.destination === null) return;
    const d = state.destination;

    setStatus(weatherStatus, "Loading weather information...", false);
    retryWeatherBtn.hidden = true;
    loadingIndicator.hidden = false;

    try {
        state.weather = await fetchWeather(d);
        setStatus(weatherStatus, "", false);
    } catch (error) {
        state.weather = null;
        setStatus(weatherStatus, "Weather information could not be loaded.", true);
        retryWeatherBtn.hidden = false;
    } finally {
        loadingIndicator.hidden = true;
        renderWeather();
    }
}

function renderWeather() {
    forecastGrid.innerHTML = "";
    if (state.weather === null) {
        currentWeather.hidden = true;
        return;
    }
    const w = state.weather;
    const code = w.current.weather_code;
    currentWeather.hidden = false;

    document.querySelector("#current-icon").textContent = weatherIcons[code] || "🌡️";
    document.querySelector("#current-temp").textContent = Math.round(w.current.temperature_2m) + "°C";
    document.querySelector("#current-condition").textContent =
        (weatherLabels[code] || "Unknown") + " | Local time: " + w.current.time.split("T")[1];
    document.querySelector("#feels-like").textContent = Math.round(w.current.apparent_temperature) + "°C";
    document.querySelector("#humidity").textContent = w.current.relative_humidity_2m + "%";
    document.querySelector("#wind").textContent = w.current.wind_speed_10m + " km/h";
    document.querySelector("#rain").textContent = w.daily.precipitation_probability_max[0] + "%";
    document.querySelector("#sunrise").textContent = w.daily.sunrise[0].split("T")[1];
    document.querySelector("#sunset").textContent = w.daily.sunset[0].split("T")[1];

    w.daily.time.forEach((day, i) => {
        const dayCode = w.daily.weather_code[i];
        const card = makeEl("div", "forecast-card");
        card.appendChild(makeEl("strong", null, day.slice(5)));
        card.appendChild(makeEl("p", "forecast-icon", weatherIcons[dayCode] || "🌡️"));
        card.appendChild(makeEl("p", null, weatherLabels[dayCode] || "Unknown"));
        card.appendChild(makeEl("p", null,
            Math.round(w.daily.temperature_2m_max[i]) + "° / " + Math.round(w.daily.temperature_2m_min[i]) + "°"));
        card.appendChild(makeEl("p", null, "Rain: " + w.daily.precipitation_probability_max[i] + "%"));
        forecastGrid.appendChild(card);
    });
}

retryWeatherBtn.addEventListener("click", loadWeather);
refreshBtn.addEventListener("click", loadWeather);



async function convertCurrency() {
    convertResult.textContent = "";
    const text = convertAmount.value.trim();
    const amount = Number(text);

    if (text === "") {
        setStatus(convertStatus, "Amount cannot be empty.", true);
        return;
    }
    if (!(amount > 0)) {
        setStatus(convertStatus, "Amount must be a number greater than zero.", true);
        return;
    }
    if (convertFrom.value === convertTo.value) {
        setStatus(convertStatus, "Choose two different currencies.", true);
        return;
    }

    setStatus(convertStatus, "Calculating exchange rate...", false);
    convertBtn.disabled = true;

    try {
        const from = convertFrom.value;
        const to = convertTo.value;
        const response = await fetch(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`);
        if (!response.ok) throw new Error("Currency request failed");
        const data = await response.json();

        const rate = data.rates[to];
        const converted = Math.round(amount * rate * 100) / 100;
        convertResult.textContent = amount + " " + from + " = " + converted + " " + to;
        setStatus(convertStatus, "Rate: 1 " + from + " = " + rate + " " + to + " (updated " + data.date + ")", false);
    } catch (error) {
        setStatus(convertStatus, "Currency conversion failed. Please try again.", true);
    } finally {
        convertBtn.disabled = false;
    }
}

convertForm.addEventListener("submit", (event) => {
    event.preventDefault();
    convertCurrency();
});



function renderBudget() {
    let spent = 0;
    const dates = [];
    state.activities.forEach((activity) => {
        spent += activity.cost;
        if (!dates.find((d) => d === activity.date)) dates.push(activity.date);
    });

    const remaining = state.budget - spent;
    const percent = state.budget > 0 ? Math.round((spent / state.budget) * 100) : 0;
    const average = dates.length > 0 ? Math.round(spent / dates.length) : 0;

    document.querySelector("#stat-spent").textContent = spent;
    document.querySelector("#stat-remaining").textContent = remaining;
    document.querySelector("#stat-average").textContent = average;
    document.querySelector("#stat-percent").textContent = percent + "%";
    document.querySelector("#stat-days").textContent = dates.length;

    barFill.style.width = Math.min(percent, 100) + "%";
    if (percent > 100) {
        barFill.classList.add("over");
    } else {
        barFill.classList.remove("over");
    }
}

budgetInput.addEventListener("input", () => {
    const text = budgetInput.value.trim();
    const value = Number(text);
    if (text !== "" && !(value >= 0)) {
        setStatus(budgetStatus, "Budget must be a number, zero or more.", true);
        return;
    }
    setStatus(budgetStatus, "", false);
    state.budget = value;
    saveStorage();
    renderBudget();
});



function sortByTime(list) {
    const sorted = [];
    list.forEach((item, i) => {
        let position = 0;
        list.forEach((other, j) => {
            const otherKey = other.date + " " + other.start;
            const itemKey = item.date + " " + item.start;
            if (otherKey < itemKey || (otherKey === itemKey && j < i)) position++;
        });
        sorted[position] = item;
    });
    return sorted;
}

function validateActivity(data) {
    if (data.title === "") return "Activity title is required.";
    if (data.location === "") return "Location cannot be empty.";
    if (data.date === "") return "Date is required.";
    if (data.start === "") return "Start time is required.";
    if (data.end === "") return "End time is required.";
    if (data.end <= data.start) return "End time must be after the start time.";
    if (!(data.cost >= 0)) return "Estimated cost must be a number, zero or more.";

    if (state.tripStart !== "" && data.date < state.tripStart) return "The date is before the trip start date (" + state.tripStart + ").";
    if (state.tripEnd !== "" && data.date > state.tripEnd) return "The date is after the trip end date (" + state.tripEnd + ").";

    const clash = state.activities.find((a) =>
        a.id !== state.editingId && a.date === data.date && data.start < a.end && data.end > a.start);
    if (clash) {
        return "This overlaps with \"" + clash.title + "\" (" + clash.start + " to " + clash.end + ").";
    }
    return "";
}

function openModal(id) {
    state.editingId = id;
    setStatus(activityError, "", true);
    activityForm.reset();

    if (id === null) {
        modalTitle.textContent = "Add activity";
    } else {
        modalTitle.textContent = "Edit activity";
        const activity = state.activities.find((a) => a.id === id);
        ["title", "location", "date", "start", "end", "category", "cost", "notes"].forEach((name) => {
            activityForm.querySelector(`[name='${name}']`).value = activity[name];
        });
    }
    modal.hidden = false;
    activityForm.querySelector("[name='title']").focus();
}

function closeModal() {
    modal.hidden = true;
    state.editingId = null;
}

activityForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(activityForm));
    data.title = data.title.trim();
    data.location = data.location.trim();
    data.notes = data.notes.trim();
    data.cost = Number(data.cost);

    const message = validateActivity(data);
    if (message !== "") {
        setStatus(activityError, message, true);
        return;
    }

    if (state.editingId === null) {
        data.id = Date.now();
        state.activities.push(data);
    } else {
        const activity = state.activities.find((a) => a.id === state.editingId);
        activity.title = data.title;
        activity.location = data.location;
        activity.date = data.date;
        activity.start = data.start;
        activity.end = data.end;
        activity.category = data.category;
        activity.cost = data.cost;
        activity.notes = data.notes;
    }

    saveStorage();
    renderItinerary();
    renderBudget();
    closeModal();
});

function createActivityCard(activity) {
    const card = makeEl("div", "activity-card");
    card.classList.add("cat-" + activity.category);
    card.appendChild(makeEl("h4", null, activity.title));
    card.appendChild(makeEl("p", null, activity.start + " to " + activity.end + " | " + activity.location));
    card.appendChild(makeEl("p", null, activity.category + " | Cost: " + activity.cost));
    if (activity.notes !== "") card.appendChild(makeEl("p", "muted", activity.notes));

    const buttons = makeEl("div", "buttons");
    const editBtn = makeEl("button", "ghost-btn", "Edit");
    editBtn.type = "button";
    editBtn.dataset.action = "edit";
    editBtn.dataset.id = activity.id;
    const deleteBtn = makeEl("button", "danger-btn", "Delete");
    deleteBtn.type = "button";
    deleteBtn.dataset.action = "delete";
    deleteBtn.dataset.id = activity.id;
    buttons.appendChild(editBtn);
    buttons.appendChild(deleteBtn);
    card.appendChild(buttons);
    return card;
}

function renderItinerary() {
    activityList.innerHTML = "";

    const filtered = state.activities.filter((a) =>
        (filterDate.value === "" || a.date === filterDate.value) &&
        (filterCategory.value === "all" || a.category === filterCategory.value));
    const sorted = sortByTime(filtered);

    activityCount.textContent = sorted.length + " activity(ies) shown";
    itineraryEmpty.hidden = sorted.length !== 0;
    itineraryEmpty.textContent = state.activities.length === 0
        ? "No activities yet. Add your first one!"
        : "No activities match the current filters.";

    let lastDate = "";
    sorted.forEach((activity) => {
        if (activity.date !== lastDate) {
            lastDate = activity.date;
            let dayTotal = 0;
            sorted.forEach((a) => {
                if (a.date === lastDate) dayTotal += a.cost;
            });
            const heading = makeEl("div", "day-heading");
            heading.appendChild(makeEl("span", null, lastDate));
            heading.appendChild(makeEl("span", null, "Day total: " + dayTotal));
            activityList.appendChild(heading);
        }
        activityList.appendChild(createActivityCard(activity));
    });
}


activityList.addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    const id = Number(event.target.dataset.id);
    if (action === "edit") {
        openModal(id);
    } else if (action === "delete") {
        state.activities = state.activities.filter((a) => a.id !== id);
        saveStorage();
        renderItinerary();
        renderBudget();
    }
});

addActivityBtn.addEventListener("click", () => openModal(null));
cancelModalBtn.addEventListener("click", closeModal);
filterDate.addEventListener("change", renderItinerary);
filterCategory.addEventListener("change", renderItinerary);
clearFiltersBtn.addEventListener("click", () => {
    filterDate.value = "";
    filterCategory.value = "all";
    renderItinerary();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
});


function currentTripData(name) {
    return {
        name: name,
        destination: state.destination,
        budget: state.budget,
        start: state.tripStart,
        end: state.tripEnd,
        activities: JSON.parse(JSON.stringify(state.activities))
    };
}


function validateTrip() {
    const name = tripNameInput.value.trim();
    if (name === "") {
        setStatus(tripStatus, "Trip name is required.", true);
        return "";
    }
    if (state.destination === null) {
        setStatus(tripStatus, "Select a destination on the dashboard first.", true);
        return "";
    }
    if (state.tripStart === "" || state.tripEnd === "") {
        setStatus(tripStatus, "Set the trip start and end dates first.", true);
        return "";
    }
    if (state.tripEnd < state.tripStart) {
        setStatus(tripStatus, "End date cannot be before the start date.", true);
        return "";
    }
    return name;
}



function renderTripForm() {
    const active = state.trips.find((t) => t.id === state.activeTripId);
    if (active) {
        tripHeading.textContent = "Editing trip: " + active.name;
        saveTripBtn.textContent = "Update trip";
        saveCopyBtn.hidden = false;
        tripNameInput.value = active.name;
    } else {
        tripHeading.textContent = "Save this trip";
        saveTripBtn.textContent = "Save trip";
        saveCopyBtn.hidden = true;
        tripNameInput.value = "";
    }
}

function addNewTrip(name) {
    const trip = currentTripData(name);
    trip.id = Date.now();
    state.trips.push(trip);
    state.activeTripId = trip.id;
}

saveTripBtn.addEventListener("click", () => {
    const name = validateTrip();
    if (name === "") return;

    const active = state.trips.find((t) => t.id === state.activeTripId);
    if (active) {

        const data = currentTripData(name);
        active.name = data.name;
        active.destination = data.destination;
        active.budget = data.budget;
        active.start = data.start;
        active.end = data.end;
        active.activities = data.activities;
        setStatus(tripStatus, "Trip updated!", false);
    } else {
        addNewTrip(name);
        setStatus(tripStatus, "Trip saved!", false);
    }
    saveStorage();
    renderTrips();
    renderTripForm();
});

saveCopyBtn.addEventListener("click", () => {
    const name = validateTrip();
    if (name === "") return;

    const active = state.trips.find((t) => t.id === state.activeTripId);
    addNewTrip(active && name === active.name ? name + " (copy)" : name);
    setStatus(tripStatus, "Saved as a new trip!", false);
    saveStorage();
    renderTrips();
    renderTripForm();
});

newTripBtn.addEventListener("click", () => {
    state.activeTripId = null;
    state.destination = null;
    state.weather = null;
    state.budget = 0;
    state.activities = [];
    state.tripStart = "";
    state.tripEnd = "";
    saveStorage();
    renderAll();
    setStatus(tripStatus, "Started a new trip. Your saved trips are untouched.", false);
});

function renderTrips() {
    tripsList.innerHTML = "";
    tripsEmpty.hidden = state.trips.length !== 0;

    state.trips.forEach((trip) => {
        const card = makeEl("div", "activity-card");
        card.appendChild(makeEl("h4", null, trip.name + (trip.id === state.activeTripId ? " (editing)" : "")));
        card.appendChild(makeEl("p", null, trip.destination.name + ", " + trip.destination.country));
        card.appendChild(makeEl("p", null,
            (trip.start ? trip.start + " to " + trip.end + " | " : "") + trip.activities.length + " activity(ies) | Budget: " + trip.budget));

        const buttons = makeEl("div", "buttons");
        const openBtn = makeEl("button", "primary-btn", "Open");
        openBtn.type = "button";
        openBtn.dataset.action = "open";
        openBtn.dataset.id = trip.id;
        const deleteBtn = makeEl("button", "danger-btn", "Delete");
        deleteBtn.type = "button";
        deleteBtn.dataset.action = "delete";
        deleteBtn.dataset.id = trip.id;
        buttons.appendChild(openBtn);
        buttons.appendChild(deleteBtn);
        card.appendChild(buttons);
        tripsList.appendChild(card);
    });
}

tripsList.addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    const id = Number(event.target.dataset.id);

    if (action === "open") {
        const trip = state.trips.find((t) => t.id === id);
        state.activeTripId = trip.id;
        state.destination = trip.destination;
        state.budget = trip.budget;
        state.tripStart = trip.start || "";
        state.tripEnd = trip.end || "";
        state.activities = JSON.parse(JSON.stringify(trip.activities));
        state.weather = null;
        saveStorage();
        renderAll();
        loadWeather();
        showView("itinerary");
    } else if (action === "delete") {
        state.trips = state.trips.filter((t) => t.id !== id);
        if (state.activeTripId === id) state.activeTripId = null;
        saveStorage();
        renderTrips();
        renderTripForm();
    }
});



function updateTripDates() {
    const start = tripStartInput.value;
    const end = tripEndInput.value;
    if (start !== "" && end !== "" && end < start) {
        setStatus(tripDatesStatus, "End date cannot be before the start date.", true);
        return;
    }
    setStatus(tripDatesStatus, "", false);
    state.tripStart = start;
    state.tripEnd = end;
    saveStorage();
}

tripStartInput.addEventListener("change", updateTripDates);
tripEndInput.addEventListener("change", updateTripDates);



const countryCurrency = {
    IN: "INR", US: "USD", GB: "GBP", JP: "JPY", AU: "AUD", CA: "CAD", CH: "CHF",
    FR: "EUR", DE: "EUR", IT: "EUR", ES: "EUR", NL: "EUR", PT: "EUR", IE: "EUR",
    AT: "EUR", BE: "EUR", GR: "EUR", FI: "EUR", SG: "SGD", TH: "THB", CN: "CNY",
    BR: "BRL", MX: "MXN", ZA: "ZAR", NZ: "NZD", SE: "SEK", NO: "NOK", DK: "DKK", TR: "TRY"
};

function setSideStatus(side, message, isError) {
    setStatus(document.querySelector(`#cmp-${side}-status`), message, isError);
}


async function loadSide(side) {
    const entry = state.compare[side];
    const retryBtn = document.querySelector(`#cmp-${side}-retry`);
    const name = entry.destination.name;

    retryBtn.hidden = true;
    entry.weather = null;
    entry.converted = null;
    setSideStatus(side, "Loading weather for " + name + "...", false);
    renderCompare();

    try {
        entry.weather = await fetchWeather(entry.destination);
        setSideStatus(side, "Loaded " + name + ".", false);
    } catch (error) {
        setSideStatus(side, "Weather could not be loaded for " + name + ".", true);
        retryBtn.hidden = false;
    }


    entry.currency = countryCurrency[entry.destination.countryCode] || "";
    const amount = Number(compareAmount.value);
    if (entry.currency !== "" && amount > 0) {
        try {
            if (entry.currency === state.homeCurrency) {
                entry.converted = amount;
            } else {
                const data = await fetchRate(state.homeCurrency, entry.currency);
                entry.converted = Math.round(amount * data.rates[entry.currency] * 100) / 100;
            }
        } catch (error) {
            entry.converted = null;
        }
    }
    renderCompare();
}

function weekSummary(w) {
    const maxes = w.daily.temperature_2m_max;
    const mins = w.daily.temperature_2m_min;
    let lowest = mins[0];
    let highest = maxes[0];
    let total = 0;
    maxes.forEach((value, i) => {
        if (value > highest) highest = value;
        if (mins[i] < lowest) lowest = mins[i];
        total += value;
    });
    return "Low " + Math.round(lowest) + "° / High " + Math.round(highest) + "° / Avg high " + Math.round(total / maxes.length) + "°";
}

function renderCompare() {
    const a = state.compare.a;
    const b = state.compare.b;
    compareCurrencyLabel.textContent = "Amount in " + state.homeCurrency + ":";

    const ready = a.weather !== null || b.weather !== null;
    compareTableCard.hidden = !ready;
    compareTable.innerHTML = "";
    if (!ready) return;

    const amount = compareAmount.value.trim();
    const weatherText = (entry, getter) => entry.weather === null ? "-" : getter(entry.weather);
    const placeText = (entry, getter) => entry.destination === null ? "-" : getter(entry.destination);
    const currencyText = (entry) => {
        if (entry.destination === null) return "-";
        if (entry.currency === "") return "Currency not available";
        if (entry.converted === null) return entry.currency + ": rate unavailable";
        return amount + " " + state.homeCurrency + " = " + entry.converted + " " + entry.currency;
    };

    const fields = [
        { label: "Current temperature", get: (e) => weatherText(e, (w) => Math.round(w.current.temperature_2m) + "°C") },
        { label: "Weather condition", get: (e) => weatherText(e, (w) => weatherLabels[w.current.weather_code] || "Unknown") },
        { label: "Rain probability", get: (e) => weatherText(e, (w) => w.daily.precipitation_probability_max[0] + "%") },
        { label: "Timezone", get: (e) => placeText(e, (d) => d.timezone) },
        { label: "Local time", get: (e) => weatherText(e, (w) => w.current.time.split("T")[1]) },
        { label: "Latitude, longitude", get: (e) => placeText(e, (d) => d.latitude + ", " + d.longitude) },
        { label: "Currency conversion", get: currencyText },
        { label: "7-day temperature", get: (e) => weatherText(e, weekSummary) }
    ];

    const head = makeEl("tr");
    head.appendChild(makeEl("th", null, ""));
    head.appendChild(makeEl("th", "col-head", placeText(a, (d) => d.name + ", " + d.country)));
    head.appendChild(makeEl("th", "col-head", placeText(b, (d) => d.name + ", " + d.country)));
    compareTable.appendChild(head);

    fields.forEach((field) => {
        const row = makeEl("tr");
        row.appendChild(makeEl("th", null, field.label));
        row.appendChild(makeEl("td", null, field.get(a)));
        row.appendChild(makeEl("td", null, field.get(b)));
        compareTable.appendChild(row);
    });
}



["a", "b"].forEach((side) => {
    const input = document.querySelector(`#cmp-${side}-input`);
    const searchBtn = document.querySelector(`#cmp-${side}-search`);
    const resultsBox = document.querySelector(`#cmp-${side}-results`);
    const retryBtn = document.querySelector(`#cmp-${side}-retry`);
    let places = [];

    async function searchSide() {
        const query = input.value.trim();
        resultsBox.innerHTML = "";
        if (query.length < 2) {
            setSideStatus(side, "Please type at least two characters.", true);
            return;
        }
        setSideStatus(side, "Searching destinations...", false);
        try {
            places = await fetchPlaces(query);
            if (places.length === 0) {
                setSideStatus(side, "No destinations found.", false);
                return;
            }
            setSideStatus(side, "Select a destination:", false);
            places.forEach((place, index) => {
                const button = makeEl("button", "result-card");
                button.type = "button";
                button.dataset.index = index;
                button.textContent = place.name + ", " + (place.admin1 ? place.admin1 + ", " : "") + place.country;
                resultsBox.appendChild(button);
            });
        } catch (error) {
            setSideStatus(side, "Search failed. Please try again.", true);
        }
    }

    searchBtn.addEventListener("click", searchSide);
    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") searchSide();
    });

    // event delegation for the result buttons of this side
    resultsBox.addEventListener("click", (event) => {
        if (event.target.dataset.index === undefined) return;
        state.compare[side] = newSide();
        state.compare[side].destination = makeDestination(places[Number(event.target.dataset.index)]);
        resultsBox.innerHTML = "";
        input.value = "";
        const d = state.compare[side].destination;
        setSideStatus(side, "Selected: " + d.name + ", " + d.country + ". Press Compare.", false);
        renderCompare();
    });

    retryBtn.addEventListener("click", () => loadSide(side));
});

compareBtn.addEventListener("click", async () => {
    if (state.compare.a.destination === null || state.compare.b.destination === null) {
        setStatus(compareStatus, "Select a destination for both A and B first.", true);
        return;
    }
    if (!(Number(compareAmount.value.trim()) > 0)) {
        setStatus(compareStatus, "Amount must be a number greater than zero.", true);
        return;
    }
    setStatus(compareStatus, "Loading both destinations...", false);
    compareBtn.disabled = true;

    // both destinations are requested together
    await Promise.all([loadSide("a"), loadSide("b")]);

    setStatus(compareStatus, "", false);
    compareBtn.disabled = false;
});


settingCurrency.addEventListener("change", () => {
    state.homeCurrency = settingCurrency.value;
    localStorage.setItem("tripwise-currency", state.homeCurrency);
    renderCompare();
});

let clearArmed = false;
clearDataBtn.addEventListener("click", () => {
    if (!clearArmed) {
    
        clearArmed = true;
        clearDataBtn.textContent = "Click again to confirm";
        setTimeout(() => {
            clearArmed = false;
            clearDataBtn.textContent = "Clear all saved data";
        }, 4000);
        return;
    }
    localStorage.removeItem("tripwise");
    state.destination = null;
    state.weather = null;
    state.budget = 0;
    state.activities = [];
    state.trips = [];
    state.activeTripId = null;
    state.tripStart = "";
    state.tripEnd = "";
    clearArmed = false;
    clearDataBtn.textContent = "Clear all saved data";
    renderAll();
    setStatus(settingsStatus, "All saved data was cleared.", false);
});


function renderAll() {
    renderDestination();
    renderWeather();
    budgetInput.value = state.budget === 0 ? "" : state.budget;
    renderBudget();
    renderItinerary();
    renderTrips();
    renderTripForm();
    tripStartInput.value = state.tripStart;
    tripEndInput.value = state.tripEnd;
    renderCompare();
}

applyTheme(localStorage.getItem("tripwise-theme") === "dark" ? "dark" : "light");
state.homeCurrency = localStorage.getItem("tripwise-currency") || "INR";
settingCurrency.value = state.homeCurrency;
loadStorage();
renderAll();
showView("dashboard");
if (state.destination !== null) loadWeather();