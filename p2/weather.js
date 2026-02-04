let city_name = "mumbai";
let url = `https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=d29d032eeb17d1679153785ad1d5b01c`;

let temp = document.querySelector(".temp");
let city = document.querySelector(".city");
let input = document.querySelector("input");
let humidity = document.querySelector(".humidity");
let wind_speed = document.querySelector(".wind_speed");
let cloud_img = document.querySelector(".cloud_img");
let button = document.querySelector("button");

let count = 0;

async function solve() {
  try {
    if (count !== 0) {
      url = `https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=d29d032eeb17d1679153785ad1d5b01c`;
    }

    let res = await axios.get(url);

    let icon = res.data.weather[0].icon;
    cloud_img.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    temp.innerHTML = `${(res.data.main.temp - 273.15).toFixed(
      0
    )}°<span style="font-size:5.2rem;">C</span>`;

    humidity.innerText = `${res.data.main.humidity}%`;
    wind_speed.innerText = `${res.data.wind.speed} Km/hr`;

    if (count !== 0) {
      city.innerText = input.value.toUpperCase();
      input.value = "";
    } else {
      city.innerText = city_name.toUpperCase();
    }

    count = 1;
  } catch (e) {
    input.value = "";
    alert("Enter a valid city name");
  }
}

solve();

button.addEventListener("click", solve);
