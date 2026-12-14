const weatherForm = document.getElementById('weather-form');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error');
const weatherSection = document.getElementById('weather');

const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const forecast = document.getElementById('forecast');

weatherForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    await getWeatherData(document.getElementById('city-input').value.trim());
});

async function getWeatherData(city) {
    if (!city) {
        errorMessage.textContent = 'Please enter a city name.';
        weatherSection.hidden = true;
        return;
    }

    loading.hidden = false;
    errorMessage.textContent = '';
    weatherSection.hidden = true;

    try {
        const cityUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
        const cityResponse = await fetch(cityUrl);

        if (!cityResponse.ok) {
            throw new Error('Failed to fetch city data.');
        }

        const cityData = await cityResponse.json();

        if (!cityData.results || cityData.results.length === 0) {
            throw new Error("City not found. Please try another city.");
        }

        const location = cityData.results[0];
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error('Failed to fetch weather data.');
        }

        const weatherData = await weatherResponse.json();

        cityName.textContent = `${location.name}, ${location.country}`;
        temperature.textContent = `${weatherData.current.temperature_2m}°C`;
        humidity.textContent = `${weatherData.current.relative_humidity_2m}%`;
        windSpeed.textContent = `${weatherData.current.wind_speed_10m} km/h`;

        forecast.innerHTML = '';

        for (let i = 1; i <= 5; i++) {
            const day = document.createElement('div');
            day.className = 'forecast-day';

            const date = new Date(weatherData.daily.time[i]+`T00:00`);
            const dayName = date.toLocaleDateString(`en-US`, { weekday:'long', day: 'numeric', month: 'short' });
            
            day.innerHTML = ` 
                <h4>${dayName}</h4>
                <p>High: ${weatherData.daily.temperature_2m_max[i]}°C</p>
                <p>Low: ${weatherData.daily.temperature_2m_min[i]}°C</p>
            `;
            forecast.appendChild(day);
        }

        weatherSection.hidden = false;
    } catch (error) {
        errorMessage.textContent =
            error.message === "Failed to fetch"
                ? "No internet connection. Please check your network."
                : error.message;

                weatherSection.hidden = true;

    } finally {
        loading.hidden = true;

    }
}

function testNairobiAPI() {    

    const city = "Nairobi";

const cityUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

fetch(cityUrl)
    .then(response => {
        if (!response.ok) {
            throw new Error("City search failed.");
        }
        return response.json();
    })
    .then(data => {
        if (!data.results || data.results.length === 0) {
            throw new Error("City not found.");
        }

        console.log(data.results[0]);


        const location = data.results[0];
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
        fetch(weatherUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Weather data fetch failed.");
                }
                return response.json();
            })
            .then(weatherData => {
                console.log(weatherData);
                // Update the UI with the weather data
            })
            .catch(error => {
                console.log("Error fetching weather data:", error);
            });
    })
    .catch(error => {
        console.log("Error fetching city data:", error);
    });
}
