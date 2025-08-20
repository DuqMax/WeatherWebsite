document.getElementById("city-input").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        fetchWeather();
    }
});

async function fetchWeather() {
    let searchInput = document.getElementById('city-input').value;
    const weatherDataSelection = document.getElementById("info");
    const cityWeatherData = document.getElementById("city-data");
    const extraData = document.getElementById("extra");
    const apiKey = "";

    if (searchInput == "") {
        document.getElementById("temperature").innerText = "Input vazio!";
        document.getElementById("temperature").style.visibility = "visible";
        extraData.style.display = "none";
        cityWeatherData.style.display = "none";
        return;
    }
    async function getLonAndLat() {
        const countryCode = 1;
        const geoCodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchInput)},${countryCode}&limit=1&appid=${apiKey}`;
        const response = await fetch(geoCodeURL);

        if (!response.ok) {
            console.log("Bad response! ", response.status);
            return;
        }

        const data = await response.json();
        if (data.length == 0) {
            let temperature = document.getElementById("temperature");
            console.log("Something went wrong here.");
            temperature.innerText = `Input inválido: "${searchInput}"`;

            weatherDataSelection.style.visibility = "visible";
            extraData.style.display = "none";
            cityWeatherData.style.display = "none";
            return;
        } else {
            return data[0];
        }
    }

    async function getWeatherData(lon, lat) {
        const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&lang=pt_br&appid=${apiKey}`;
        const response = await fetch(weatherURL);
        if (!response.ok) {
            console.log("Bad response! ", response.status);
            return;
        }
        const data = await response.json();

        cityWeatherData.style.display = "block";
        weatherDataSelection.style.visibility = "visible";
        extraData.style.display = "flex";
        let weatherState = data.weather[0].description;
        weatherState = weatherState.charAt(0).toUpperCase() + weatherState.slice(1);
        
        document.getElementById("weather-state").innerText = weatherState;

        document.getElementById("city-name").innerText = data.name; 
        document.getElementById("humidity").innerText = `${data.main.humidity}%`; 
        document.getElementById("wind").innerText = `${Math.round(data.wind.speed * 3.6)} km/h`; 

        document.getElementById("temperature").innerText = `${Math.round(data.main.temp - 273.15)} C°`;   
    }

    document.getElementById("city-input").value = "";
    const geoCodeData = await getLonAndLat();
    getWeatherData(geoCodeData.lon, geoCodeData.lat);
}