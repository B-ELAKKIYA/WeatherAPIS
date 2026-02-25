import { useState } from "react";

function WeatherByMonth() {
  const [month, setMonth] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!month) {
      alert("Enter month (1-12)");
      return;
    }

    const year = "2023";
    const start = `${year}-${month.padStart(2, "0")}-01`;
    const end = `${year}-${month.padStart(2, "0")}-28`;

    try {
      setLoading(true);

      const response = await fetch(
        `https://archive-api.open-meteo.com/v1/archive?latitude=28.61&longitude=77.23&start_date=${start}&end_date=${end}&daily=temperature_2m_max&timezone=auto`
      );

      const data = await response.json();

      const formatted = data.daily.time.map((date, index) => ({
        date,
        temp: data.daily.temperature_2m_max[index],
      }));

      setResults(formatted);

    }catch (err) {
  console.error(err); 
  alert("Error fetching data");
}finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Weather by Month</h2>

      <input
        type="number"
        placeholder="Enter month (1-12)"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
      />

      <button onClick={fetchWeather}>Search</button>

      {loading && <p>Loading...</p>}

      {results.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Max Temp</th>
            </tr>
          </thead>
          <tbody>
            {results.map((item, index) => (
              <tr key={index}>
                <td>{item.date}</td>
                <td>{item.temp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default WeatherByMonth;