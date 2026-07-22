# lovelyweatherinnit
The objective of this project is to create a frontend web app that shows the weather forecast in a chosen location. This project utilises HTML, CSS, Javascript, and usage of Google and OpenWeather APIs.

## Showcase

[![Website demonstration](https://img.youtube.com/vi/tb74_C66fD4/maxresdefault.jpg)](https://youtu.be/tb74_C66fD4)

### Brief explanation

This website calls the OpenWeather API after making a navigator.geolocator call to find the default location. Using Javascript and Google Place API the website can now autocomplete cities across the world, and pass the cities' geographical data through the OpenWeather API to update the page with relevant forecast information.

## How to set it up

Acquire an OpenWeather API key and replace API_KEY in script.js with your key. Acquire a Google Cloud Console API Key with the Google Maps Javascript API, Places API and Places(New) API, and replace the API key in index.html, located in the script tag with the Google URL. 

## What I have overcame so far

I had to get familiar with calling APIs and manipulating their data. Google's API documentation was especially hard to read, however I perservered and got it to work in the end. 

## Things to do
- Integrate more forecasts so users can plan ahead
- Integrate AI calls to suggest to users what to wear based on the weather
- Feels like temperature when hovering on the actual temperature

## Credits
All code written was mostly by me, however the initAutocomplete() and onPlaceChanged() functions drew heavily from [Google's video](https://youtu.be/tb74_C66fD4) on working the API. 

Weather icons and integration are created by [Erik Flowers](https://github.com/erikflowers/weather-icons). 

