const API_KEY="cf5ad643a10dc4a9c358956e0eccd5c0";

// Yeh function add karo API_KEY ke neeche
function getWeatherEmoji(iconCode) {
    const icons = {
        "01d": "☀️",   // clear sky day
        "01n": "🌙",   // clear sky night
        "02d": "⛅",   // few clouds day
        "02n": "☁️",   // few clouds night
        "03d": "☁️",   // scattered clouds
        "03n": "☁️",
        "04d": "☁️",   // broken clouds
        "04n": "☁️",
        "09d": "🌧️",  // shower rain
        "09n": "🌧️",
        "10d": "🌦️",  // rain day
        "10n": "🌧️",  // rain night
        "11d": "⛈️",  // thunderstorm
        "11n": "⛈️",
        "13d": "❄️",   // snow
        "13n": "❄️",
        "50d": "🌫️",  // mist
        "50n": "🌫️",
    };
    return icons[iconCode] || "🌡️";
}

function changeBackground(iconCode) {
    const backgrounds = {
        // ☀️ Clear sky - warm sunny
        "01d": "linear-gradient(135deg, #f7971e, #ffd200, #f9a825)",
        // 🌙 Clear night - dark blue
        "01n": "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        // ⛅ Few clouds day - light blue
        "02d": "linear-gradient(135deg, #89f7fe, #66a6ff, #a8edea)",
        // ☁️ Few clouds night
        "02n": "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
        // ☁️ Scattered/broken clouds - grey blue
        "03d": "linear-gradient(135deg, #bdc3c7, #a0aec0, #718096)",
        "03n": "linear-gradient(135deg, #373b44, #4286f4, #373b44)",
        "04d": "linear-gradient(135deg, #bdc3c7, #95a5a6, #7f8c8d)",
        "04n": "linear-gradient(135deg, #2c3e50, #3d4f60, #2c3e50)",
        // 🌧️ Rain - dark grey
        "09d": "linear-gradient(135deg, #4b6cb7, #6a85b6, #546e7a)",
        "09n": "linear-gradient(135deg, #1c2e4a, #2d4a6e, #1c2e4a)",
        "10d": "linear-gradient(135deg, #536976, #6a8fa7, #78909c)",
        "10n": "linear-gradient(135deg, #1a2a3a, #2d4a6e, #1a2a3a)",
        // ⛈️ Thunderstorm - dark dramatic
        "11d": "linear-gradient(135deg, #1a1a1a, #3d3d3d, #4a4a4a)",
        "11n": "linear-gradient(135deg, #0d0d0d, #1a1a1a, #0d0d0d)",
        // ❄️ Snow - white light blue
        "13d": "linear-gradient(135deg, #e0eafc, #cfdef3, #ffffff)",
        "13n": "linear-gradient(135deg, #a8c0ff, #c2d9ff, #e8f0ff)",
        // 🌫️ Mist/Fog - dull grey
        "50d": "linear-gradient(135deg, #d3d3d3, #b0bec5, #cfd8dc)",
        "50n": "linear-gradient(135deg, #546e7a, #607d8b, #546e7a)",
    };
    
    const bg = backgrounds[iconCode] || "linear-gradient(135deg, #e0eafc, #cfdef3, #a8edea)";
    document.body.style.background = bg;
    document.body.style.transition = "background 1s ease"; // smooth change
}

async function getWeather(){
    const city=document.getElementById("cityInput").value.trim();
    const card=document.getElementById("weatherBody");
    const errorMsg=document.getElementById("errorMsg");
    const loader = document.getElementById("loader");

    if(!city)
    {
        return;
    }
    loader.style.display = "flex";
    card.style.display = "none";
    errorMsg.style.display = "none"
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try{
        const response=await fetch(url);
        if(!response.ok)throw new Error("City not found");
        const data=await response.json();
        document.getElementById("cityName").textContent=`${data.name},${data.sys.country}`;
        document.getElementById("temp").textContent=`${Math.round(data.main.temp)}°C`;
        document.getElementById("description").textContent=data.weather[0].description;
        document.getElementById("humidity").textContent=`${data.main.humidity}% Humidity`;
        document.getElementById("wind").textContent=`${data.wind.speed}m/s Wind`;
        document.getElementById("weatherIcon").textContent = getWeatherEmoji(data.weather[0].icon);
        changeBackground(data.weather[0].icon);

        loader.style.display = "none"; 
        card.style.display = "block";
        errorMsg.style.display = "none";
    }
    catch(err){
        loader.style.display = "none";
        card.style.display="none";
        errorMsg.style.display="block";
    }
}
document.getElementById("cityInput").addEventListener("keypress",(e)=>{
    if(e.key==="Enter")getWeather();
})