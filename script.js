const apiKey = '2ffc2c214a4bfc6fe5fa9912d5dc3aea'; // OpenWeather API key

async function getWeather() {
    const city = document.getElementById("city").value;
    if (!city) return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();

    document.getElementById("temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.getElementById("location").innerHTML = data.name;
    document.getElementById("humidity").innerHTML = data.main.humidity + "%";
    document.getElementById("wind").innerHTML = data.wind.speed + " km/h";

    const icon = data.weather[0].main;
    const img = document.getElementById("icon");

    if (icon === "Clouds") img.src = "https://cdn-icons-png.flaticon.com/512/414/414825.png";
    else if (icon === "Clear") img.src = "https://cdn-icons-png.flaticon.com/512/869/869869.png";
    else if (icon === "Rain") img.src = "https://cdn-icons-png.flaticon.com/512/414/414974.png";
    else img.src = "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";
}

