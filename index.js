#!/usr/bin/env node

// Node.js built-in fetch (v18+)
const city = process.argv[2];

if (!city) {
    console.log("Please provide a city name.");
    process.exit(1);
}

console.log(`Fetching weather for ${city}...`);

// Using wttr.in for free weather API
const url = `https://wttr.in/${city}?format=j1`; // JSON format

async function getWeather() {
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch weather data.");

        const data = await res.json();

        if (!data.current_condition) {
            console.log(`No weather data found for "${city}".`);
            return;
        }

        const current = data.current_condition[0];
        const tempC = current.temp_C;
        const condition = current.weatherDesc[0].value;
        const windKmph = current.windspeedKmph;

        console.log(`Weather in ${city}:`);
        console.log(`Temperature: ${tempC}°C`);
        console.log(`Condition: ${condition}`);
        console.log(`Wind: ${windKmph} km/h`);
    } catch (err) {
        console.error("Error fetching weather:", err.message);
    }
}

getWeather();


