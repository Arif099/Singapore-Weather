// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

async function fetchWeatherData() {
  try {
    const response = await fetch(
      'https://api.data.gov.sg/v1/environment/2-hour-weather-forecast'
    );
    const data = await response.json();
    const items = data.items;
    const forecasts = items[0].forecasts;

    for (const forecast of forecasts) {
      console.log(`Area: ${forecast.area}, Forecast: ${forecast.forecast}`);
    }
  } catch (error) {
    console.log('Error in fetch, ', error);
  }
}

fetchWeatherData();
