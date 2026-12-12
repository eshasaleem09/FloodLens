import { useState } from "react";
import {
  CloudSun,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  Thermometer,
  Search,
  MapPin
} from "lucide-react";
import "./WeatherUpdates.css";

function WeatherUpdates() {
  const [city, setCity] = useState("");

  const weatherData = [
    {
      city: "Lahore",
      temperature: "28°C",
      condition: "Partly Cloudy",
      humidity: "65%",
      wind: "14 km/h",
      rain: "40%",
      icon: <CloudSun size={32} />
    },
    {
      city: "Islamabad",
      temperature: "24°C",
      condition: "Rainy",
      humidity: "78%",
      wind: "18 km/h",
      rain: "75%",
      icon: <CloudRain size={32} />
    },
    {
      city: "Karachi",
      temperature: "32°C",
      condition: "Sunny",
      humidity: "55%",
      wind: "11 km/h",
      rain: "10%",
      icon: <Sun size={32} />
    }
  ];

  const filteredWeather = weatherData.filter((weather) =>
    weather.city.toLowerCase().includes(city.toLowerCase())
  );

  return (
    <div className="weather-page">
      <div className="weather-heading">
        <div>
          <h1>Weather Updates</h1>
          <p>Monitor weather conditions across different cities.</p>
        </div>

        <div className="weather-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
      </div>

      <div className="weather-grid">
        {filteredWeather.length > 0 ? (
          filteredWeather.map((weather) => (
            <div className="weather-card" key={weather.city}>
              <div className="weather-card-top">
                <div>
                  <h3><MapPin size={16} /> {weather.city}</h3>
                  <p>{weather.condition}</p>
                </div>
                <div className="weather-icon">{weather.icon}</div>
              </div>

              <div className="weather-temperature">
                {weather.temperature}
              </div>

              <div className="weather-details">
                <div>
                  <Droplets size={18} />
                  <span>Humidity</span>
                  <strong>{weather.humidity}</strong>
                </div>

                <div>
                  <Wind size={18} />
                  <span>Wind</span>
                  <strong>{weather.wind}</strong>
                </div>

                <div>
                  <CloudRain size={18} />
                  <span>Rain Chance</span>
                  <strong>{weather.rain}</strong>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="weather-empty">No weather information found for this city.</p>
        )}
      </div>

      <p className="weather-note">
        These are sample weather readings for demonstration purposes, not live forecasts.
      </p>
    </div>
  );
}

export default WeatherUpdates;