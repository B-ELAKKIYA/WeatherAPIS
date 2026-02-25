import { useState } from "react";

function WeatherByDate() {
  const [date, setDate] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!date) {
      alert("Please select a date");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://archive-api.open-meteo.com/v1/archive?latitude=28.61&longitude=77.23&start_date=${date}&end_date=${date}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
      );

      const data = await response.json();

      setResult({
        max: data.daily.temperature_2m_max[0],
        min: data.daily.temperature_2m_min[0],
      });

   } catch (err) {
  console.error(err);
  setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Weather by Date</h2>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={fetchWeather}>Search</button>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {result && (
        <div className="result">
          <p>Max Temperature: {result.max} °C</p>
          <p>Min Temperature: {result.min} °C</p>
        </div>
      )}
    </div>
  );
}

export default WeatherByDate;