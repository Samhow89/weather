const ICAO = "GCTS";
const apiUrl = `https://aviationweather.gov/api/data/metar?ids=${ICAO}&format=json`;
const url = `https://api.allorigins.win/raw?url=${encodeURIComponent(apiUrl)}`;

async function getWeather() {
    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.length > 0) {
            const metar = data[0];

            const tempC = metar.temp;
            const windSpeedKt = metar.wspd;

            const windSpeedMph = windSpeedKt
                ? (windSpeedKt * 1.15078).toFixed(1)
                : "Unavailable";

            document.getElementById("weather").innerHTML = `
                <p>Temperature: ${tempC}°C</p>
                <p>Wind Speed: ${windSpeedMph} mph</p>
            `;
        } else {
            document.getElementById("weather").innerHTML =
                "<p>No METAR data available.</p>";
        }
    } catch (error) {
        document.getElementById("weather").innerHTML =
            "<p>Error fetching weather data.</p>";
        console.error(error);
    }
}

getWeather();