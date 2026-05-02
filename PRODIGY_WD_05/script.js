const apiKey = "b76ab54b20afcc89a2b0f88af3a9f13c";

async function getWeather() {
  const city = document.getElementById("city").value;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    document.getElementById("weather").style.display = "block";
    document.getElementById("error").innerText = "";

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + "°C";
    document.getElementById("desc").innerText = data.weather[0].description;
    document.getElementById("humidity").innerText = data.main.humidity;
    document.getElementById("wind").innerText = data.wind.speed;

    const icon = data.weather[0].icon;
    document.getElementById("icon").src =
      `https://openweathermap.org/img/wn/${icon}@2x.png`;

    const condition = data.weather[0].main.toLowerCase();
    setBackground(condition);

  } catch (error) {
    document.getElementById("weather").style.display = "none";
    document.getElementById("error").innerText = "Invalid city name!";
  }
}

function setBackground(condition) {
  let bg = "";

  if (condition.includes("clear")) {
    bg = "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9')";
  } 
  else if (condition.includes("cloud")) {
    bg = "url('https://images.unsplash.com/photo-1499346030926-9a72daac6c63')";
  } 
  else if (condition.includes("rain")) {
    bg = "url('https://images.unsplash.com/photo-1501696461415-6bd6660c6742')";
  } 
  else if (condition.includes("snow")) {
    bg = "url('https://images.unsplash.com/photo-1608889175113-cc4b7bba5e1b')";
  } 
  else if (condition.includes("mist") || condition.includes("fog")) {
    bg = "url('https://images.unsplash.com/photo-1482192596544-9eb780fc7f66')";
  } 
  else {
    bg = "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')";
  }

  document.body.style.backgroundImage = bg;
}