async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "//api key kamu di sini//";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      document.getElementById("result").innerText = "Kota tidak ditemukan.";
      return;
    }

    const temp = data.main.temp;
    const condition = data.weather[0].description;

    document.getElementById("result").innerText =
      `Suhu di ${city}: ${temp}°C, kondisi: ${condition}`;
  } catch (error) {
    document.getElementById("result").innerText = "Error mengambil data.";
  }
}
