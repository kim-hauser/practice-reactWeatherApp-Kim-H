import { useEffect, useRef, useState } from "react";
import { weatherData } from "../mockWeather.js";

export default function CityForecast({ city, onBack }) {
  const [forecast, setForecast] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | ready | error
  const [showDetails, setShowDetails] = useState(false);

  const detailsRef = useRef(null);

  useEffect(() => {
    if (!city) return;

    setShowDetails(false);
    setStatus("loading");
    setForecast(null);

    const timer = setTimeout(() => {
      const result = weatherData[city];

      if (!result) {
        setStatus("error");
        setForecast(null);
        return;
      }

      setForecast(result);
      setStatus("ready");
    }, 400);

    return () => clearTimeout(timer);
  }, [city]);

  function handleViewDetails() {
    setShowDetails(true);

    requestAnimationFrame(() => {
      detailsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  return (
    <div style={{ marginTop: 18, padding: 16, border: "1px solid #ddd", borderRadius: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <h2 style={{ margin: 0 }}>Forecast: {city}</h2>
        <button type="button" onClick={onBack} style={{ padding: "8px 12px", borderRadius: 10 }}>
          Back
        </button>
      </div>

      {status === "loading" && <p>Loading weather…</p>}

      {status === "error" && (
        <p>
          Sorry — I don’t have weather for <b>{city}</b>.
        </p>
      )}

      {status === "ready" && forecast && (
        <>
          <p style={{ fontSize: 18 }}>
            <b>Summary:</b> {forecast.summary}
          </p>

          <button
            type="button"
            onClick={handleViewDetails}
            style={{ padding: "8px 12px", borderRadius: 10 }}
          >
            View Details
          </button>

          {showDetails && (
            <div
              ref={detailsRef}
              style={{ marginTop: 18, paddingTop: 10, borderTop: "1px solid #eee" }}
            >
              <h3>Details</h3>
              <p>{forecast.details}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}