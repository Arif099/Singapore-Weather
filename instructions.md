Objective: Create a simple coding exercise that demonstrates fetching weather data from the API (https://api.data.gov.sg/v1/environment/2-hour-weather-forecast) using fetch() and async.

## Steps
1. Create an `async function` named `fetchWeatherData`.
2. Inside the function, use the `fetch()` method with the given API URL to fetch the weather data.
3. Use `await` to wait for the data, and then convert the fetched data to JSON using the `json()` method.
4. Extract the `items` array from the JSON data and then, for the first item in the array, extract the `forecasts` array.
5. Use a `for of loop` to iterate through the `forecasts` array.
6. Inside the loop, use template literals to log the `area` and `forecast` for each forecast.

Output example (the actual data may vary):

```
Area: Ang Mo Kio, Forecast: Cloudy
Area: Bedok, Forecast: Cloudy
Area: Bishan, Forecast: Cloudy
...
```

<details>
<summary>Full Code</summary>

```javascript
async function fetchWeatherData() {
  const apiUrl = 'https://api.data.gov.sg/v1/environment/2-hour-weather-forecast';
  const response = await fetch(apiUrl);
  const data = await response.json();
  const items = data.items;
  const forecasts = items[0].forecasts;

  for (const forecast of forecasts) {
    console.log(`Area: ${forecast.area}, Forecast: ${forecast.forecast}`);
  }
}

fetchWeatherData();
```
</details>