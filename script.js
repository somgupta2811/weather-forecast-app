// ==========================
// WEATHER API KEY
// ==========================

const apiKey =
"c2423460fa4147b69e0143725260806";

// ==========================
// SELECT ELEMENTS
// ==========================

const cityInput =
document.getElementById("cityInput");

const searchBtn =
document.getElementById("searchBtn");

const cityName =
document.getElementById("cityName");

const temperature =
document.getElementById("temperature");

const condition =
document.getElementById("condition");

const humidity =
document.getElementById("humidity");

const wind =
document.getElementById("wind");

const weatherIcon =
document.getElementById("weatherIcon");

// ==========================
// FETCH WEATHER FUNCTION
// ==========================

async function getWeather(city){

    try{

        cityName.innerText =
        "Loading...";

        const url =
        `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

        const response =
        await fetch(url);

        const data =
        await response.json();

        if(data.error){

            cityName.innerText =
            "City Not Found";

            temperature.innerText = "--";

            condition.innerText = "--";

            humidity.innerText = "--%";

            wind.innerText = "-- km/h";

            weatherIcon.src = "";

            return;
        }

        cityName.innerText =
        `${data.location.name}, ${data.location.country}`;

        temperature.innerText =
        `${data.current.temp_c}°C`;

        condition.innerText =
        data.current.condition.text;

        humidity.innerText =
        `${data.current.humidity}%`;

        wind.innerText =
        `${data.current.wind_kph} km/h`;

        weatherIcon.src =
        "https:" +
        data.current.condition.icon;

    }

    catch(error){

        cityName.innerText =
        "Something went wrong";

        console.log(error);

    }
}

// ==========================
// BUTTON CLICK
// ==========================

searchBtn.addEventListener(
"click",
() => {

    const city =
    cityInput.value.trim();

    if(city !== ""){

        getWeather(city);

    }
}
);

// ==========================
// ENTER KEY SUPPORT
// ==========================

cityInput.addEventListener(
"keypress",
(event)=>{

    if(event.key==="Enter"){

        searchBtn.click();

    }

}
);

// ==========================
// DEFAULT CITY
// ==========================

getWeather("Guna");