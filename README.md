Skyline — Weather App

A responsive weather forecasting web app built with HTML, CSS, and JavaScript. Search any city worldwide to get real-time weather conditions, or use your current location for instant local forecasts.



Features

🔍 City search — get live weather for any city in the world
📍 Geolocation support — one click to get weather for your current location
🌡️ Real-time data — current temperature, "feels like" temperature, humidity, and wind speed
🎨 Dynamic weather icons — icon and description update based on actual conditions (clear, cloudy, rain, snow, storms, etc.)
📱 Fully responsive — works smoothly on mobile, tablet, and desktop
⚡ No API key required — powered by the free, open-source Open-Meteo API


Tech Stack

HTML — semantic structure
CSS — custom properties (CSS variables), flexbox, grid, animations
JavaScript  — async/await, fetch API, DOM manipulation
Open-Meteo API — free weather and geocoding data


How It Works


User enters a city name and submits the search form
The app calls Open-Meteo's Geocoding API to convert the city name into latitude/longitude coordinates
Those coordinates are passed to the Forecast API to fetch current weather data
Weather codes (WMO standard) are mapped to matching emoji icons and descriptions
Results are rendered dynamically into the UI, with error handling for invalid cities or failed requests
