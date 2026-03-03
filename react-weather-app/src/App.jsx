import { useState } from "react";
import CityList from "./components/CityList";
import CityForecast from "./components/CityForecast";

export default function App() {
  const cities = ["NewYork", "London", "Tokyo"];
  const [selectedCity, setSelectedCity] = useState("");

  return (
    <div style={{ maxWidth: 720, margin: "40px auto", padding: 16, fontFamily: "system-ui" }}>
      <h1 style={{ marginTop: 0 }}>City Weather</h1>

      <CityList
        cities={cities}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
      />

      {selectedCity && (
        <CityForecast
          city={selectedCity}
          onBack={() => setSelectedCity("")}
        />
      )}
    </div>
  );
}