// ====== HTML se elements uthana ======
const input = document.querySelector('.input');
const button = document.querySelector('.button');

const cityName = document.querySelector(".weather-card h2");
const dateText = document.querySelector(".weather-card p");
const temp = document.querySelector(".weather-card .temp");

const values = document.querySelectorAll(".stat .value");
const dailyList = document.querySelector(".daily-list");
// ====== API KEY ======
const API_KEY = "d1be427e961de0b6269f2a8760e3987d";

// ====== Button click event ======
button.addEventListener("click", () => {

  // 1️⃣ Input se city name lena
  const city = input.value.trim();

  // 2️⃣ Empty input check
  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  // 3️⃣ API URL banana
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

  // 4️⃣ API call
  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })

    // 5️⃣ Data milne ke baad UI update
    .then(data => {
      console.log(data);
      // City + Country
      cityName.textContent = `${data.name}, ${data.sys.country}`;
console.log(`${data.name}, ${data.sys.country}`);
      // Temperature
      temp.textContent = `${Math.round(data.main.temp)}°`;

      // Feels Like
      values[0].textContent = `${Math.round(data.main.feels_like)}°C`;

      // Humidity
      values[1].textContent = `${data.main.humidity}%`;

      // Wind Speed
      values[2].textContent = `${data.wind.speed} km/h`;

      // Precipitation / Clouds
      values[3].textContent = `${data.clouds.all}%`;

      // 6️⃣ Date set karna
      const today = new Date();
      const options = {
        weekday: "long",
        year: "numeric",
        month: "short",
        day: "numeric"
      };

      const days =['sun','mon','tue','wed','thu','fri','sat']

      const todays = new Date();
      let todaysIndex = todays.getDay()
console.log(todays.getDay());
      dateText.textContent = today.toLocaleDateString("en-US", options);
      console.log(data);
      const lat = data.coord.lat;
      const lon = data.coord.lon;
      // console.log(data);     
      // ---------- DAILY FORECAST ----------
      const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,visibility,uv_index,surface_pressure&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,sunrise,sunset&timezone=auto&forecast_days=7`;
      console.log(forecastUrl)
      fetch(forecastUrl)
        .then(res => res.json())
        .then(forecastData => {
          console.log(forecastData.daily.temperature_2m_max);
          const dailyForecasting = forecastData.daily.temperature_2m_max
          console.log(dailyForecasting);
          dailyForecasting.forEach((temp,i) => {
            // dailyList.innerHTML = ""
            // console.log(i);
            // const index = todaysIndex +i
            // let index = todaysIndex
            // if(todaysIndex<6){
            //   todaysIndex +=1
            //   console.log(todaysIndex);
            // }
            // if(todaysIndex<6){
            //   todaysIndex++
            //   console.log(todaysIndex);
            // }else {
            //   todaysIndex = 0
            // }
            // console.log(todaysIndex);
            // const html = `
        // <div class="bg-[#26243f] rounded-xl p-4">
        //                 <h2>${days[todaysIndex]}</h2>
        //                 <p>${temp}</p>
        //             </div>
        // `
        // console.log(html);
        dailyList.innerHTML +=`
        <div class="bg-[#26243f] rounded-xl p-4">

                        <h2>${days[todaysIndex]}</h2>

                        <p>${temp}</p>
                    </div>
        `
          if(todaysIndex<6){
              todaysIndex++
              console.log(todaysIndex);
            }else {
              todaysIndex = 0
            }
            console.log(todaysIndex);
      })
        });
    });


})

  // 7️⃣ Error handling
  .catch(error => {
    alert(error.message);
  });




