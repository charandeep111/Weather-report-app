import "./index.css";

import axios from "axios";
import { useState } from "react";

function App() {
  const [data, setData] = useState({});

  const [location, setLocation] = useState("");

  const [weather, setWeather] = useState({});

  const searchLocation = async (event) => {
    if (event.key === "Enter") {
      try {
        const geoResponse = await axios.get(
          `https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=5&appid=77055e2b7fa97752bb4188d839cf75b2`
        );
        const city = geoResponse.data[0];
        setData(city);

        const weatherResponse = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${city.lat}&lon=${city.lon}&appid=77055e2b7fa97752bb4188d839cf75b2&units=imperial`
        );
        setWeather(weatherResponse.data);

        setLocation("");
      } catch (error) {
        console.log(error);
      }
    }
  };
  return (
    <div className="app">
      <div className="search">
        <input
          className="input"
          id="location"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          onKeyDown={searchLocation}
          placeholder="Enter location"
          type="text"
        />
      </div>
      <div className="container">
        <div className="top">
          <div className="location">
            <p className="bold">{data.name}</p>
          </div>

          <div className="temp">
            {weather.main ? <h1>{weather.main.temp.toFixed()}°F</h1> : null}
          </div>

          <div className="description">
            {weather.weather ? (
              <p className="bold">{weather.weather[0].description}</p>
            ) : null}
          </div>
          {data.name !== undefined && (
            <div className="bottom">
              <div className="feels">
                {weather.weather ? (
                  <p className="bold">{weather.main.feels_like.toFixed()}°F</p>
                ) : null}
                <p className="bold">Feels like</p>
              </div>

              <div className="humidity">
                {weather.weather ? (
                  <p className="bold">{weather.main.humidity}%</p>
                ) : null}
                <p className="bold">Humidity</p>
              </div>

              <div className="wind">
                <p className="bold">{weather.wind?.speed?.toFixed()}MPH</p>
                <p className="bold">Wind Speed</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
