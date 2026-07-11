// Get HTML elements
var form = document.getElementById("searchForm");
var input = document.getElementById("cityInput");
var statusEl = document.getElementById("status");
var card = document.getElementById("card");
var locateBtn = document.getElementById("locateBtn");

// Weather codes
var WEATHER_CODES = {
    0: ["☀️", "Clear Sky"],
    1: ["🌤️", "Mainly Clear"],
    2: ["⛅", "Partly Cloudy"],
    3: ["☁️", "Overcast"],
    45: ["🌫️", "Fog"],
    61: ["🌧️", "Light Rain"],
    63: ["🌧️", "Rain"],
    65: ["🌧️", "Heavy Rain"],
    71: ["🌨️", "Snow"],
    80: ["🌦️", "Rain Showers"],
    95: ["⛈️", "Thunderstorm"]
};

// Show message
function setStatus(message, error) {
    statusEl.innerText = message;

    if (error) {
        statusEl.classList.add("error");
    } else {
        statusEl.classList.remove("error");
    }
}

// Display weather
function showWeather(place, country, weather) {

    var icon = "🌡️";
    var description = "Unknown";

    if (WEATHER_CODES[weather.weathercode]) {
        icon = WEATHER_CODES[weather.weathercode][0];
        description = WEATHER_CODES[weather.weathercode][1];
    }

    document.getElementById("place").innerHTML = place + " <span id='country'>" + country + "</span>";
    document.getElementById("icon").innerText = icon;
    document.getElementById("temp").innerHTML = Math.round(weather.temperature) + "<sup>°C</sup>";
    document.getElementById("desc").innerText = description;
    document.getElementById("feels").innerText = Math.round(weather.apparent_temperature) + "°";
    document.getElementById("humidity").innerText = weather.humidity + "%";
    document.getElementById("wind").innerText = weather.windspeed + " km/h";

    card.classList.add("show");
}

// Get weather using latitude and longitude
function getWeather(lat, lon, place, country) {

    setStatus("Loading weather...", false);

    var url = "https://api.open-meteo.com/v1/forecast?latitude=" +
        lat +
        "&longitude=" +
        lon +
        "&current=temperature_2m,apparent_temperature,relative_humidity_2m,weathercode,wind_speed_10m&timezone=auto";

    fetch(url)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {

            var current = data.current;

            var weather = {
                temperature: current.temperature_2m,
                apparent_temperature: current.apparent_temperature,
                humidity: current.relative_humidity_2m,
                windspeed: current.wind_speed_10m,
                weathercode: current.weathercode
            };

            showWeather(place, country, weather);
            setStatus("", false);
        })
        .catch(function () {
            setStatus("Unable to load weather.", true);
        });
}

// Search city
function searchCity(city) {

    card.classList.remove("show");
    setStatus("Searching city...", false);

    var url = "https://geocoding-api.open-meteo.com/v1/search?name=" +
        city +
        "&count=1&language=en&format=json";

    fetch(url)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {

            if (!data.results || data.results.length == 0) {
                setStatus("City not found.", true);
                return;
            }

            var cityData = data.results[0];

            getWeather(
                cityData.latitude,
                cityData.longitude,
                cityData.name,
                cityData.country
            );
        })
        .catch(function () {
            setStatus("Something went wrong.", true);
        });
}

// Search button
form.addEventListener("submit", function (event) {

    event.preventDefault();

    var city = input.value.trim();

    if (city == "") {
        setStatus("Please enter a city name.", true);
        return;
    }

    searchCity(city);
});

// Current location button
locateBtn.addEventListener("click", function () {

    if (!navigator.geolocation) {
        setStatus("Geolocation is not supported.", true);
        return;
    }

    setStatus("Getting your location...", false);

    navigator.geolocation.getCurrentPosition(

        function (position) {

            getWeather(
                position.coords.latitude,
                position.coords.longitude,
                "Your Location",
                ""
            );

        },

        function () {
            setStatus("Unable to get your location.", true);
        }

    );

});

// Default city
window.onload = function () {
    searchCity("Islamabad");
};