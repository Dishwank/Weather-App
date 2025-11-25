async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    if (city === "") return;

    const apiKey = "f44865da5d5607be1abd039759b4ff8c"; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
        document.getElementById("weatherResult").innerHTML = "City not found.";
        return;
    }

    document.getElementById("weatherResult").innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Weather: ${data.weather[0].description}</p>
    `;
}
