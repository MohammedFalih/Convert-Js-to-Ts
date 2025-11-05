"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var rxjs_1 = require("rxjs");
var apiURL = "https://api.openweathermap.org/data/2.5/weather?&appid=748778755175dcebdaf648c31eb5369b&units=metric&q=";
console.log(apiURL);
var searchCity = document.getElementById("city");
var searchBtn = document.querySelector("#searchBtn");
function checkWeather(city) {
    return new rxjs_1.Observable(function (observer) {
        fetch(apiURL + city)
            .then(function (response) {
            if (response.status === 404) {
                document.querySelector(".errMsg").style.display = "block";
                document.querySelector(".weather").style.display = "none";
                document.querySelector(".condition").style.display = "none";
                document.querySelector(".level").style.display = "none";
                observer.error('City not found');
            }
            else {
                return response.json();
            }
        })
            .then(function (data) {
            console.log(data);
            document.querySelector("#cityName").innerHTML = data.name;
            document.querySelector("#temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.querySelector("#high").innerHTML = "H: " + Math.round(data.main.temp_max) + "°C";
            document.querySelector("#low").innerHTML = "L: " + Math.round(data.main.temp_min) + "°C";
            document.querySelector("#type").innerHTML = data.weather[0].main;
            document.querySelector(".errMsg").style.display = "none";
            document.querySelector(".weather").style.display = "block";
            document.querySelector(".condition").style.display = "block";
            document.querySelector(".level").style.display = "block";
            observer.next();
            observer.complete();
        })
            .catch(function (error) {
            observer.error(error);
        });
    });
}
// Event listener for search button
searchBtn === null || searchBtn === void 0 ? void 0 : searchBtn.addEventListener("click", function () {
    checkWeather(searchCity.value).subscribe({
        next: function () { },
        error: function (error) {
            console.error(error);
        },
    });
    searchCity.value = "";
});
// searchBtn?.addEventListener("click", () => {
//     checkWeather(searchCity.value);
//     searchCity.value = "";
// });
// function checkWeather(city: string){
//     return fetch(apiURL+city)
//     .then((response)=> {
//         if(response.status === 404){
//             document.querySelector<HTMLElement>(".errMsg")!.style.display = "block";
//             document.querySelector<HTMLElement>(".weather")!.style.display = "none";
//             document.querySelector<HTMLElement>(".condition")!.style.display = "none";
//             document.querySelector<HTMLElement>(".level")!.style.display = "none";
//         }
//         else return response.json();
//     })
//     .then((data: WeatherData)=> {
//         console.log(data);
//         document.querySelector("#cityName")!.innerHTML = data.name;
//         document.querySelector("#temp")!.innerHTML = Math.round(data.main.temp) + "°C";
//         document.querySelector("#high")!.innerHTML = "H: " + Math.round(data.main.temp_max) + "°C";
//         document.querySelector("#low")!.innerHTML = "L: " + Math.round(data.main.temp_min) + "°C";
//         document.querySelector("#type")!.innerHTML = data.weather[0].main;
//         document.querySelector<HTMLElement>(".errMsg")!.style.display = "none";
//         document.querySelector<HTMLElement>(".weather")!.style.display = "block";
//         document.querySelector<HTMLElement>(".condition")!.style.display = "block";
//         document.querySelector<HTMLElement>(".level")!.style.display = "block";
//     })
// }
// async function checkWeather(city: string): Promise<void> {
//     const response: Response = await fetch(apiURL + city);
//     if (response.status === 404) {
//         document.querySelector<HTMLElement>(".errMsg")!.style.display = "block";
//         document.querySelector<HTMLElement>(".weather")!.style.display = "none";
//         document.querySelector<HTMLElement>(".condition")!.style.display = "none";
//         document.querySelector<HTMLElement>(".level")!.style.display = "none";
//     } else {
//         const data: WeatherData = await response.json();
//         console.log(data);
//         document.querySelector("#cityName")!.innerHTML = data.name;
//         document.querySelector("#temp")!.innerHTML = Math.round(data.main.temp) + "°C";
//         document.querySelector("#high")!.innerHTML = "H: " + Math.round(data.main.temp_max) + "°C";
//         document.querySelector("#low")!.innerHTML = "L: " + Math.round(data.main.temp_min) + "°C";
//         document.querySelector("#type")!.innerHTML = data.weather[0].main;
//         document.querySelector<HTMLElement>(".errMsg")!.style.display = "none";
//         document.querySelector<HTMLElement>(".weather")!.style.display = "block";
//         document.querySelector<HTMLElement>(".condition")!.style.display = "block";
//         document.querySelector<HTMLElement>(".level")!.style.display = "block";
//     }
// }
