const API_KEY = ""; 
const GOOGLE_API_KEY = "";
//this URL is used to get weather data with latitude and longitude
const API_URL = "https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}&units=metric";
const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={API key}&units=metric";
//and this one is to get the city name with latitude and longitude
const REVERSE_URL = "https://api.openweathermap.org/geo/1.0/reverse?lat={lat}&lon={lon}&limit={limit}&appid={API key}"

let usercity = "";
let usercountry = "";
let userlat = "";
let userlong = "";

//to allow the elements to fade in upon page load
document.querySelector(".weather").style.display = "none";
document.querySelector(".windhum").style.display = "none";
document.getElementById("left-arrow").style.display = "none";
document.getElementById("right-arrow").style.display = "none";

function displayWeather(location, temp, feels_like, humidity, windspeed, gust, winddir, desc) {
    document.querySelector(".location").innerHTML = location;
    document.querySelector(".temp").innerHTML = temp;
    document.querySelector(".humidity-value").innerHTML = "Humidity: " + humidity;
    document.querySelector(".wind-speed").innerHTML = "Wind speed: " + windspeed;
    document.querySelector(".wind-gust").innerHTML = "Gust: " + gust;
    document.querySelector(".desc").innerHTML = desc;
    document.getElementById("wind-direction-icon").className = "wi wi-wind from-" + winddir + "-deg";
    $("section.weather").fadeIn();
    $("section.windhum").fadeIn();
    updateArrowState();
}

function updateArrowState() {
    const leftArrow = document.getElementById("left-arrow");
    const rightArrow = document.getElementById("right-arrow");
    const hasForecast = Array.isArray(currentDayForecasts) && currentDayForecasts.length > 0;

    if (!hasForecast) {
        leftArrow.style.display = "none";
        rightArrow.style.display = "none";
        return;
    }

    leftArrow.style.display = "block";
    rightArrow.style.display = "block";

    const canGoBack = dayTracker >= 0;
    const canGoForward = dayTracker < dayAmt - 1;

    leftArrow.style.opacity = canGoBack ? "1" : "0.3";
    leftArrow.style.borderStyle = canGoBack ? "solid" : "hidden";
    leftArrow.style.pointerEvents = canGoBack ? "auto" : "none";

    rightArrow.style.opacity = canGoForward ? "1" : "0.3";
    rightArrow.style.borderStyle = canGoForward ? "solid" : "hidden";
    rightArrow.style.pointerEvents = canGoForward ? "auto" : "none";
}

let currentLocation;
const currentWeather = {};
let realTime = false;

async function getWeather(lat, long) {
    const response = await fetch(API_URL.replace("{lat}", lat).replace("{lon}", long).replace("{API key}", API_KEY));
    const data = await response.json();
    console.log(data);
    // const location = data.name;
    currentLocation = data.name;
    const temp = Math.round(data.main.temp) + "°C";
    const feels_like = Math.round(data.main.feels_like) + "°C";
    const humidity = data.main.humidity + "%";
    const windspeed = Math.round((data.wind.speed * 2.237)) + " mph";
    const gust = Math.round((data.wind.gust * 2.237)) + " mph";
    const winddir = data.wind.deg;
    const desc = data.weather[0].description;
    
    setFeelsLike(feels_like);
    currentWeather.temp = temp;
    currentWeather.feels_like = feels_like;
    currentWeather.humidity = humidity;
    currentWeather.windspeed = windspeed;
    currentWeather.gust = gust;
    currentWeather.winddir = winddir;
    currentWeather.desc = desc;

    usercountry = data.sys.country;

    // document.querySelector(".location").innerHTML = location;
    // document.querySelector(".temp").innerHTML = temp;
    // document.querySelector(".humidity-value").innerHTML = "Humidity: " + humidity;
    // document.querySelector(".wind-speed").innerHTML = "Wind speed: " + windspeed;
    // document.querySelector(".wind-gust").innerHTML = "Gust: " + gust;
    // document.querySelector(".desc").innerHTML = desc;
    // document.getElementById("wind-direction-icon").className = "wi wi-wind from-" + winddir + "-deg";
    setUserDate();
    displayWeather(currentLocation, temp, feels_like, humidity, windspeed, gust, winddir, desc);
    initAutocomplete();
}
function getUserLoc() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            const lat = position.coords.latitude;
            const long = position.coords.longitude;

            try {
                const response = await fetch(REVERSE_URL.replace("{lat}", lat).replace("{lon}", long).replace("{limit}", 1).replace("{API key}", API_KEY));
                const citydata = await response.json();
                console.log(citydata);

                if (Array.isArray(citydata) && citydata.length > 0) {
                    usercity = citydata[0].name;
                    userlat = citydata[0].lat;
                    userlong = citydata[0].lon;
                    console.log(usercity, userlat, userlong);
                    usercountry = citydata[0].country;
                }
            } catch (error) {
                console.warn("Reverse geocoding failed, falling back to coordinates.", error);
            }

            await getWeather(lat, long);
            await getForecast(lat, long);
            realTime = true;
        }, (error) => {
            console.error("Geolocation failed.", error);
        });
    }
}

getUserLoc();
document.getElementById("left-arrow").addEventListener("click", timeBack);
document.getElementById("right-arrow").addEventListener("click", timeForward);
document.getElementById("helpwrapper").addEventListener("mouseenter", displayHelpBox);
document.getElementById("helpwrapper").addEventListener("mouseleave", hideHelpBox);

function initAutocomplete() {
    //centering the search criteria around the users current location, for more accurate autocomplete predictions
    const center = { lat: Number(userlat), lng: Number(userlong) };

    if (!Number.isFinite(center.lat) || !Number.isFinite(center.lng)) {
        return;
    }

    const defaultBounds = {
        north: center.lat + 0.1,
        south: center.lat - 0.1,
        east: center.lng + 0.1,
        west: center.lng - 0.1,
    }
    autocomplete = new google.maps.places.Autocomplete(
        document.getElementById("autocomplete"),
        {
            types: ['locality', 'sublocality'],
            includedRegionCodes: [usercountry],
            fields: ['place_id', 'geometry', 'name'],
            bounds: defaultBounds,
        });
        autocomplete.addListener("place_changed", onPlaceChanged);
}

async function onPlaceChanged() {
    var place = autocomplete.getPlace();

    if (!place.geometry) {
        document.getElementById("autocomplete").placeholder = "Enter city name";
    } else {
        const lat = place.geometry.location.lat();
        const long = place.geometry.location.lng();
        $("section.weather").fadeOut(10);
        $("section.windhum").fadeOut(10);
        await getWeather(lat, long);
        await getForecast(lat, long);
    }
}

const userLocalTime = new Date();
let currentDate = userLocalTime.getDate();
let currentDay = userLocalTime.getDay();
let currentMonth = userLocalTime.getMonth() + 1;
let currentHour = userLocalTime.getHours();
let currentMinute = userLocalTime.getMinutes();
let current_ampm = "";

function formatClockDate(date) {
    const dayName = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][date.getDay()];
    const monthName = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][date.getMonth()];
    const displayHour = date.getHours() % 12 || 12;
    const ampm = date.getHours() < 12 ? "AM" : "PM";
    const paddedMinute = String(date.getMinutes()).padStart(2, "0");

    return {
        day: dayName,
        date: date.getDate() + " " + monthName,
        time: displayHour + ":" + paddedMinute + " " + ampm,
    };
}

function setUserDate() {
    const display = formatClockDate(new Date());
    document.querySelector("#day").innerHTML = display.day;
    document.querySelector("#date").innerHTML = display.date;
    document.querySelector("#time").innerHTML = display.time;
}

function setForecastDate(dtText) {
    const forecastTime = new Date(dtText.replace(" ", "T"));
    const display = formatClockDate(forecastTime);
    document.querySelector("#day").innerHTML = display.day;
    document.querySelector("#date").innerHTML = display.date;
    document.querySelector("#time").innerHTML = display.time;
}

async function getForecast(lat, long) {
    const response = await fetch(FORECAST_URL.replace("{lat}", lat).replace("{lon}", long).replace("{API key}", API_KEY));
    const data = await response.json();
    forecastRemainingDay(data);
    console.log(data);
}

let currentDayForecasts;
let dayAmt = 0;
let dayTracker = -1;
let nextDayForecasts;
let nextDayAmt = 0;
let nextDayTracker;

function forecastRemainingDay(rawdata) {
    currentDayForecasts = rawdata.list.filter(day => (day.dt_txt.substring(8, 10) == currentDate));
    dayAmt = currentDayForecasts.length;
    dayTracker = -1;
    updateArrowState();
    console.log(rawdata.list);
    console.log(rawdata.list[0].dt_txt);
    console.log(currentDayForecasts);
}

function timeForward() {
    if (!Array.isArray(currentDayForecasts) || currentDayForecasts.length === 0) {
        return;
    }

    if (dayTracker >= currentDayForecasts.length - 1) {
        updateArrowState();
        return;
    }

    dayTracker += 1;

    const forecast = currentDayForecasts[dayTracker];
    const temp = Math.round(forecast.main.temp) + "°C";
    const feels_like = Math.round(forecast.main.feels_like) + "°C";
    const humidity = forecast.main.humidity + "%";
    const windspeed = Math.round((forecast.wind.speed * 2.237)) + " mph";
    const gust = Math.round((forecast.wind.gust * 2.237)) + " mph";
    const winddir = forecast.wind.deg;
    const desc = forecast.weather[0].description;

    setFeelsLike(feels_like);
    setForecastDate(forecast.dt_txt);
    displayWeather(currentLocation, temp, feels_like, humidity, windspeed, gust, winddir, desc);
    realTime = false;
    updateArrowState();
}

function timeBack() {
    if (!Array.isArray(currentDayForecasts) || currentDayForecasts.length === 0) {
        return;
    }

    if (dayTracker <= 0) {
        dayTracker = -1;
        setUserDate();
        displayWeather(currentLocation, currentWeather.temp, currentWeather.feels_like, currentWeather.humidity, currentWeather.windspeed, currentWeather.gust, currentWeather.winddir, currentWeather.desc);
        realTime = true;
        updateArrowState();
        return;
    }

    dayTracker -= 1;

    const forecast = currentDayForecasts[dayTracker];
    const temp = Math.round(forecast.main.temp) + "°C";
    const feels_like = Math.round(forecast.main.feels_like) + "°C";
    const humidity = forecast.main.humidity + "%";
    const windspeed = Math.round((forecast.wind.speed * 2.237)) + " mph";
    const gust = Math.round((forecast.wind.gust * 2.237)) + " mph";
    const winddir = forecast.wind.deg;
    const desc = forecast.weather[0].description;

    setFeelsLike(feels_like);
    setForecastDate(forecast.dt_txt);
    displayWeather(currentLocation, temp, feels_like, humidity, windspeed, gust, winddir, desc);
    realTime = false;
    updateArrowState();
}

function displayHelpBox() {
    document.getElementById("help-box").style.display = "block";    
    document.getElementById("help-box").addEventListener("mouseenter", displayHelpBox);
}

function hideHelpBox() {
    document.getElementById("help-box").style.display = "none";
    document.getElementById("help-box").addEventListener("mouseleave", hideHelpBox);
}

function setFeelsLike(feels_like) {
    document.getElementById("help-text").innerHTML = "Feels like: " + feels_like;
}