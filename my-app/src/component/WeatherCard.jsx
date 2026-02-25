import React from "react";

function WeatherCard({ weather }){
  return (
    <div>
      <h4>{weather.date}</h4>
      <p>Temp: {weather.temperature} °C</p>
      <p>Humidity: {weather.humidity}%</p>
      <p>Pressure: {weather.pressure} hPa</p>
      <p>Condition: {weather.weather_condition}</p>
    </div>
  );
}

export default WeatherCard;