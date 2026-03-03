export default function CityList({ cities, selectedCity, onSelectCity }) {
  return (
    <div>
      <h2>Choose a city</h2>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {cities.map((cityKey) => (
          <button
            key={cityKey}
            onClick={() => onSelectCity(cityKey)}
            style={{
              padding: "10px 14px",
              borderRadius: 10,
              border: "1px solid #ccc",
              cursor: "pointer",
              fontWeight: selectedCity === cityKey ? "700" : "400",
            }}
          >
            {cityKey}
          </button>
        ))}
      </div>
    </div>
  );
}