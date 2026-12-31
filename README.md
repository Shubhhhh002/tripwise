# TripWise

A client-side travel planning web application that combines destination search, real-time weather forecasts, currency conversion, side-by-side destination comparison, itinerary building, and budget tracking in one interface.

**Live Demo:** https://Shubhhhh002.github.io/tripwise/

## Problem Statement
Planning a trip usually requires juggling multiple tools—one for weather forecasts, another for currency conversion, and spreadsheets or notes for daily schedules and budgets. TripWise solves this by unifying destination research, weather, exchange rates, itinerary scheduling (with time-clash detection), and budget tracking into a single lightweight web app that persists data locally.

## Features
- **Destination Search:** Search cities worldwide with debounced live input and view metadata (region, timezone, coordinates, population).
- **Real-Time Weather & 7-Day Forecast:** Displays current temperature, weather condition with icons, feels-like temperature, humidity, wind speed, rain probability, sunrise/sunset times, and a 7-day forecast.
- **Currency Converter:** Converts amounts between INR, USD, EUR, GBP, JPY, and AUD using live exchange rates.
- **Itinerary Builder:** Add, edit, and delete activities via a modal form with category color-coding (Sightseeing, Food, Shopping, Adventure, Transport, Hotel, Other), automatic chronological sorting, and daily cost totals.
- **Filtering:** Filter activities by date and/or category with one-click filter reset.
- **Budget Tracker:** Tracks total spent, remaining budget, daily average spend, percentage used, planned days, and an animated progress bar that turns red when over budget.
- **Saved Trips Management:** Save, update, duplicate ("Save as new copy"), open, and delete multiple trips.
- **Side-by-Side Destination Comparison:** Compare two destinations concurrently across current weather, rain probability, timezone, local time, coordinates, 7-day temperature summary, and automatic local currency conversion.
- **Theme & Settings:** Light/Dark mode toggle, configurable home currency, and a two-click "Clear all saved data" safety control.

## APIs Used
1. **Open-Meteo Geocoding API** (`https://geocoding-api.open-meteo.com/v1/search`) – Searches cities and returns coordinates, country code, region, timezone, and population.
2. **Open-Meteo Weather Forecast API** (`https://api.open-meteo.com/v1/forecast`) – Fetches current weather conditions and 7-day daily forecasts using latitude and longitude.
3. **Frankfurter Currency API** (`https://api.frankfurter.dev/v1/latest`) – Fetches live foreign exchange rates for the currency converter and destination comparison.

## How to Run the Project
1. Clone the repository:
   ```bash
   git clone https://github.com/Shubhhhh002/tripwise.git
   ```
2. Open the `tripwise` folder and double-click `index.html` to open it in any web browser (or use the VS Code Live Server extension).
3. No API keys, backend server, or build tools are required.

## Screenshots
| Dashboard | Itinerary & Budget |
| :---: | :---: |
| ![Dashboard](./screenshots/dashboard.png) | ![Itinerary](./screenshots/itinerary.png) |

| Compare Destinations | Dark Mode / Mobile |
| :---: | :---: |
| ![Compare](./screenshots/compare.png) | ![Mobile](./screenshots/mobile.png) |

## Responsive Behaviour
- **Desktop (> 760px):** Two-column CSS Grid layout with a fixed 200px sidebar and a flexible main workspace (max-width 960px), plus a 2-column comparison grid.
- **Mobile & Tablet (≤ 760px):** Collapses to a single-column layout; the sidebar converts into a horizontally scrollable top navigation bar; header elements wrap cleanly; the comparison grid stacks vertically; and the 7-day forecast grid and comparison table scroll horizontally to prevent overflow.

## Known Limitations
- **Local-Only Persistence:** All trips and settings are stored in browser `localStorage`; data does not sync across devices and is lost if browser storage is cleared.
- **Limited Currency Options:** The currency converter and home currency dropdowns support 6 currencies (INR, USD, EUR, GBP, JPY, AUD), and the automatic country-to-currency mapping in Compare covers 30 countries.
- **No URL Encoding on Search Query:** Search queries are interpolated directly into the Geocoding API URL without `encodeURIComponent`, which may affect queries with special characters.
- **No Export/Share Option:** Itineraries cannot yet be exported to PDF or shared via a link.

## Future Improvements
- Add `encodeURIComponent()` to search queries and expand currency/country coverage.
- Export itineraries to PDF or CSV.
- Add drag-and-drop activity reordering and interactive maps.
- Support cloud authentication and cross-device trip syncing.