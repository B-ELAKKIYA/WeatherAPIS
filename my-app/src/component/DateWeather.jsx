import React, { useState ,useEffect } from "react";
import { getWeatherByDate } from "react";
import WeatherCard from "./WeatherCard";

function DateWeather() {
  const [date, setDate] = useState("");
  const [weather, setWeather] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    try {
      const data = await getWeatherByDate(date);
      setWeather(data);
      setError("");
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("No data found");
      setWeather([]);
    }
  };
  useEffect(() => {
      fetch("https://openweathermap.org/api")
        .then((res) => res.json())
        .then((data) => setDate(data))
        
    }, []);

  return (
    <div>
      <h2>Search Weather by Date</h2>

      <input type="date" value={date} onChange={(e) => setDate(e.target.value)}  />
     
      <button onClick={handleSearch}>Search</button>

      {error && <p>{error}</p>}

      {weather.map((item, index) => (
        <WeatherCard key={index} weather={item} />
      ))}
    </div>
  );
}

export default DateWeather;