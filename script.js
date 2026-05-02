const button = document.getElementById("searchBtn");
const input = document.getElementById("cityInput");
const result = document.getElementById("weatherResult");

// Convert city → coordinates
async function getCoordinates(city) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
  const res = await fetch(geoUrl);
  const data = await res.json();

  if (!data.results) throw new Error("City not found");

  return {
    lat: data.results[0].latitude,
    lon: data.results[0].longitude,
    name: data.results[0].name
  };
}

// Get weather
async function getWeather(lat, lon) {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
  const res = await fetch(weatherUrl);
  return res.json();
}

// Weather icon logic
function getWeatherIcon(code) {
  if (code === 0) return "☀️";
  if (code <= 3) return "⛅";
  if (code <= 48) return "🌫️";
  if (code <= 67) return "🌧️";
  if (code <= 77) return "❄️";
  return "🌈";
}

// Button click
button.addEventListener("click", async () => {
  const city = input.value;

  if (city === "") return;

  result.innerHTML = `<div class="loader"></div>`;

  try {
    const { lat, lon, name } = await getCoordinates(city);
    const weatherData = await getWeather(lat, lon);

    const temp = weatherData.current_weather.temperature;
    const code = weatherData.current_weather.weathercode;
    const icon = getWeatherIcon(code);

    result.innerHTML = `
      <div class="card">
        <h2>${name}</h2>
        <div class="icon">${icon}</div>
        <p>${temp}°C</p>
      </div>
    `;
  } catch (err) {
    result.innerHTML = "City not found!";
  }
});

// Enter key support
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") button.click();
});