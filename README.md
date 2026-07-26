# lovelyweatherinnit
The objective of this project is to create a frontend web app that shows the weather forecast in a chosen location. This project utilises HTML, CSS, Javascript, and usage of Google and OpenWeather APIs.

## Showcase

First version

[![Website demonstration](https://img.youtube.com/vi/tb74_C66fD4/maxresdefault.jpg)](https://youtu.be/tb74_C66fD4)

Final version

[![Website demonstration](https://img.youtube.com/vi/i6Dp1mxcnVY/maxresdefault.jpg)](https://youtu.be/i6Dp1mxcnVY)

### Brief explanation

This website calls the OpenWeather API after making a navigator.geolocator call to find the default location. Using Javascript and Google Place API the website can now autocomplete cities across the world, and pass the cities' geographical data through the OpenWeather API to update the page with relevant forecast information. Users can view the feels like temperature by hovering on the question mark, and can view the weather for the rest of the day at 3 hour intervals by clicking on the arrows.

## How to set it up

Acquire an OpenWeather API key and replace API_KEY in script.js with your key. Acquire a Google Cloud Console API Key with the Google Maps Javascript API, Places API and Places(New) API, and replace the API key in index.html, located in the script tag with the Google URL. 

## Challenges I faced

I had to get familiar with calling APIs and manipulating their data. Google's API documentation was especially hard to read, however I perservered and got it to work in the end. Took me a while to correctly parse the forecast and allow the user to click and browse the weather for the day.

## Things to do
- ~~Integrate more forecasts so users can plan ahead~~ **complete**
- ~~Integrate AI calls to suggest to users what to wear based on the weather~~ *Scrapped as this is not a needed feature - users will know what they want to wear without needing an AI agent to tell them*
- ~~Feels like temperature when hovering on the actual temperature~~ **complete**

## Credits
All code written was mostly by me, however the initAutocomplete() and onPlaceChanged() functions drew heavily from [Google's video](https://youtu.be/tb74_C66fD4) on working the API. 

Weather icons and integration are created by [Erik Flowers](https://github.com/erikflowers/weather-icons). 

