import { useState } from "react";

function WeatherStats() {
  const [year, setYear] = useState("");
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchStats = async () => {
    if (!year) {
      alert("Enter a year");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `https://archive-api.open-meteo.com/v1/archive?latitude=28.61&longitude=77.23&start_date=${year}-01-01&end_date=${year}-12-31&daily=temperature_2m_max&timezone=auto`
      );

      const data = await response.json();

      const monthly = {};

      data.daily.time.forEach((date, index) => {
        const month = date.split("-")[1];
        if (!monthly[month]) monthly[month] = [];
        monthly[month].push(data.daily.temperature_2m_max[index]);
      });

      const calculated = Object.keys(monthly).map((m) => {
        const temps = monthly[m];
        const min = Math.min(...temps);
        const max = Math.max(...temps);
        const avg =
          temps.reduce((a, b) => a + b, 0) / temps.length;

        return { month: m, min, avg: avg.toFixed(1), max };
      });

      setStats(calculated);

    } catch (err) {
  console.error(err);   
  alert("Error fetching data");
} finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Temperature Stats by Year</h2>

      <input
        type="number"
        placeholder="Enter year (e.g. 2022)"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />

      <button onClick={fetchStats}>Get Stats</button>

      {loading && <p>Loading...</p>}

      {stats.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Month</th>
              <th>Min</th>
              <th>Avg</th>
              <th>Max</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((item, index) => (
              <tr key={index}>
                <td>{item.month}</td>
                <td>{item.min}</td>
                <td>{item.avg}</td>
                <td>{item.max}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default WeatherStats;