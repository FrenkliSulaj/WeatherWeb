const apiKey = "d44c169fb4c788c1350379c47ff52dfd";

function getWeather() {
  const city = document.getElementById("citySelect").value;
  const result = document.getElementById("result");

  if (!city) {
    result.innerHTML = '<div class="alert alert-secondary">Select a city</div>';
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
      console.log(data); 

      if (data.cod != 200) {
        result.innerHTML = `<div class="alert alert-danger">${data.message}</div>`;
        return;
      }

      const temp = data.main.temp;
      const weather = data.weather[0].description;
      const humidity = data.main.humidity;
      const wind = data.wind.speed;
      const icon = data.weather[0].icon;

      result.innerHTML = `
        <h4 class="fw-bold">${data.name}</h4>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${weather}">
        <p>
          <span class="badge bg-primary fs-6">🌡 ${temp} °C</span>
          <span class="badge bg-info text-dark">☁️ ${weather}</span>
        </p>
        <p>
          <span class="badge bg-success">💧 Humidity: ${humidity}%</span>
          <span class="badge bg-warning text-dark">🌬 Wind: ${wind} m/s</span>
        </p>
      `;
    })
    .catch(error => {
      console.error(error);
      result.innerHTML = `<div class="alert alert-danger">Error fetching data</div>`;
    });
}