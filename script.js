async function fetchWeatherData(city) {
    const apiKey = 'e961180d67549450f3f3fe0862ad65e5';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) {
        throw new Error('City not found 😢');
      }
  
      const data = await response.json();
      console.log('Weather data:', data);
  
      // Extract and display key weather info
      const weatherInfo = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Condition:</strong> ${data.weather[0].description}</p>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather icon">
      `;
  
      document.getElementById('weather-result').innerHTML = weatherInfo;
    } catch (error) {
      console.error('Error fetching weather data:', error);
      document.getElementById('weather-result').innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
  }
  
  // Event listener for search button
  document.getElementById('search-btn').addEventListener('click', function () {
    const city = document.getElementById('city-input').value.trim();
    if (city === '') {
      document.getElementById('weather-result').innerHTML = '<p style="color:yellow;">⚠️ Please enter a city name.</p>';
    } else {
      fetchWeatherData(city);
    }
  });
  