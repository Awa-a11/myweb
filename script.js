// Your name: Awa Dioamnde, 

// CHANGE 1: pick your own city. Change the name and its two coordinates.
// The city's name, used in the sentence on the page
let cityName = "Abijan";
// How far north the city is
let latitude = 5.35;
// How far east or west the city is (west is negative)
let longitude = -4.01;

// The web address of the Open-Meteo weather API (free, no key needed)
let baseUrl = "https://api.open-meteo.com/v1/forecast";

// A function that asks the API for the weather and shows it.
// "async" means this function is allowed to wait for things.
async function showWeather() {
  // Build the full address: details go after the ? and are joined with &
  // CHANGE 2: to also get wind speed, change temperature_2m to temperature_2m,wind_speed_10m
  let url = baseUrl + "?latitude=" + latitude + "&longitude=" + longitude + "&current=temperature_2m,wind_speed_10m";
  // Ask the API for the weather, and wait until the answer arrives
  let response = await fetch(url);
  // Open the answer as JSON data we can read, and wait for that too
  let data = await response.json();
  // Follow the path to the temperature: open "current", then read "temperature_2m"
  let temperature = data.current.temperature_2m;
   let wind = data.current.wind_speed_10m;
  

  // Find the box in index.html with id="weather"
  let weatherBox = document.querySelector("#weather");
  // Put a sentence with the city and temperature inside the box


  //weatherBox.innerHTML = "It is " + temperature + "°C in " + cityName +  " right now.";

  weatherBox.innerHTML = "The temperature in " + cityName + " is " + temperature + "°C. The wind is " + wind + " km/h.";

  // CHANGE 2 (continued): read data.current.wind_speed_10m and add it to the sentence
} // End of the function

// Run the function once, when the page loads
showWeather();
