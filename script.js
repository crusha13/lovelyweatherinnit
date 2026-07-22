//place your OpenWeather API key here
const API_KEY = ""; 
//this URL is used to get weather data with latitude and longitude
const API_URL = "https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}&units=metric";
//and this one is to get the city name with latitude and longitude
const REVERSE_URL = "http://api.openweathermap.org/geo/1.0/reverse?lat={lat}&lon={lon}&limit={limit}&appid={API key}"
let usercity = "";
let usercountry = "";
let userlat = "";
let userlong = "";

//to allow the elements to fade in upon page load
document.querySelector(".weather").style.display = "none";
document.querySelector(".windhum").style.display = "none";

async function getWeather(lat, long) {
    const response = await fetch(API_URL.replace("{lat}", lat).replace("{lon}", long).replace("{API key}", API_KEY));
    const data = await response.json();
    console.log(data);
    const location = data.name;
    const temp = Math.round(data.main.temp) + "°C";
    const feels_like = Math.round(data.main.feels_like) + "°C";
    const humidity = data.main.humidity + "%";
    const windspeed = Math.round((data.wind.speed * 2.237)) + " mph";
    const gust = Math.round((data.wind.gust * 2.237)) + " mph";
    const winddir = data.wind.deg;
    const desc = data.weather[0].description;
    usercountry = data.sys.country;

    document.querySelector(".location").innerHTML = location;
    document.querySelector(".temp").innerHTML = temp;
    document.querySelector(".humidity-value").innerHTML = "Humidity: " + humidity;
    document.querySelector(".wind-speed").innerHTML = "Wind speed: " + windspeed;
    document.querySelector(".wind-gust").innerHTML = "Gust: " + gust;
    document.querySelector(".desc").innerHTML = desc;
    document.getElementById("wind-direction-icon").className = "wi wi-wind from-" + winddir + "-deg";

    // document.querySelector(".weather").style.visibility = "hidden";
    // document.querySelector(".windhum").style.visibility = "hidden";
    // document.querySelector(".weather").style.display = "flex";
    // document.querySelector(".windhum").style.display = "flex";
    $("section.weather").fadeIn();
    $("section.windhum").fadeIn();
    initAutocomplete();
}

async function getUserLoc() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            const lat = position.coords.latitude;
            const long = position.coords.longitude;
            const response = await fetch(REVERSE_URL.replace("{lat}", lat).replace("{lon}", long).replace("{limit}", 1).replace("{API key}", API_KEY));
            const citydata = await response.json();
            console.log(citydata);
            usercity = citydata[0].name;
            userlat = citydata[0].lat;
            userlong = citydata[0].lon;
            console.log(usercity, userlat, userlong);
            usercountry = citydata[0].country;
            await getWeather(lat, long);
        });
    }
}

getUserLoc();



function initAutocomplete() {
    //centering the search criteria around the users current location, for more accurate autocomplete predictions
    const center = { lat: userlat, lng: userlong };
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

function onPlaceChanged(){
    var place = autocomplete.getPlace();

    if (!place.geometry) {
        document.getElementById("autocomplete").placeholder = "Enter city name";
    } else {
        const lat = place.geometry.location.lat();
        const long = place.geometry.location.lng();
        $("section.weather").fadeOut(10);
        $("section.windhum").fadeOut(10);
        getWeather(lat, long);
    }
}