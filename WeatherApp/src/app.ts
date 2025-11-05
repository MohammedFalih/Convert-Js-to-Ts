import { Observable } from 'rxjs';

const apiURL: string = "https://api.openweathermap.org/data/2.5/weather?&appid=748778755175dcebdaf648c31eb5369b&units=metric&q=";
console.log(apiURL);
const searchCity: HTMLInputElement | null = document.getElementById("city") as HTMLInputElement;
const searchBtn: Element | null = document.querySelector("#searchBtn") as HTMLElement  ;

interface WeatherData {
    name: string;
    main: {
        temp: number;
        temp_max: number;
        temp_min: number;
    };
    weather: Array<{ main: string }>;
}

function checkWeather(city: string): Observable<void> {
    return new Observable((observer) => {
        fetch(apiURL + city)
            .then((response: Response) => {
                if (response.status === 404) {
                    document.querySelector<HTMLElement>(".errMsg")!.style.display = "block";
                    document.querySelector<HTMLElement>(".weather")!.style.display = "none";
                    document.querySelector<HTMLElement>(".condition")!.style.display = "none";
                    document.querySelector<HTMLElement>(".level")!.style.display = "none";
                    observer.error('City not found');
                } else {
                    return response.json();
                }
            })
            .then((data: WeatherData) => {
                console.log(data);
                document.querySelector("#cityName")!.innerHTML = data.name;
                document.querySelector("#temp")!.innerHTML = Math.round(data.main.temp) + "°C";
                document.querySelector("#high")!.innerHTML = "H: " + Math.round(data.main.temp_max) + "°C";
                document.querySelector("#low")!.innerHTML = "L: " + Math.round(data.main.temp_min) + "°C";
                document.querySelector("#type")!.innerHTML = data.weather[0].main;
                document.querySelector<HTMLElement>(".errMsg")!.style.display = "none";
                document.querySelector<HTMLElement>(".weather")!.style.display = "block";
                document.querySelector<HTMLElement>(".condition")!.style.display = "block";
                document.querySelector<HTMLElement>(".level")!.style.display = "block";
                observer.next();
                observer.complete();
            })
            .catch((error: any) => {
                observer.error(error);
            });
    });
}

// Event listener for search button
searchBtn?.addEventListener("click", () => {
    checkWeather(searchCity.value).subscribe({
        next: () => {},
        error: (error) => {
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