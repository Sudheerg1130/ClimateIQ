import { useState } from "react";
import Navbar from "../components/Navbar";
import { getWeatherByCity } from "../services/weatherApi";

function Compare() {
  const [city1, setCity1] = useState("");
  const [city2, setCity2] = useState("");

  const [weather1, setWeather1] =
    useState(null);

  const [weather2, setWeather2] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleCompare =
    async () => {
      if (!city1 || !city2) {
        setError(
          "Please enter both cities"
        );
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data1 =
          await getWeatherByCity(city1);

        const data2 =
          await getWeatherByCity(city2);

        setWeather1(data1);
        setWeather2(data2);
      } catch (err) {
        setError(
          "One or both cities not found"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <>
      <Navbar />

      <div
        className="
        min-h-screen
        bg-gradient-to-br
        from-slate-900
        via-blue-900
        to-cyan-700
        text-white
        p-8
      "
      >
        <div className="max-w-7xl mx-auto">

          <h1 className="text-5xl font-bold text-center">
            Weather Comparison
          </h1>

          <p className="text-center text-blue-100 mt-2">
            Compare weather between two cities
          </p>

          <div className="flex flex-col md:flex-row gap-4 mt-10">

            <input
              type="text"
              placeholder="First City"
              value={city1}
              onChange={(e) =>
                setCity1(e.target.value)
              }
              className="
                flex-1
                p-4
                rounded-xl
                bg-white/10
                backdrop-blur-lg
                border border-white/20
                outline-none
              "
            />

            <input
              type="text"
              placeholder="Second City"
              value={city2}
              onChange={(e) =>
                setCity2(e.target.value)
              }
              className="
                flex-1
                p-4
                rounded-xl
                bg-white/10
                backdrop-blur-lg
                border border-white/20
                outline-none
              "
            />

            <button
              onClick={handleCompare}
              className="
                bg-cyan-500
                px-6
                rounded-xl
                font-bold
                hover:bg-cyan-400
              "
            >
              Compare
            </button>

          </div>

          {loading && (
            <p className="mt-5">
              Loading...
            </p>
          )}

          {error && (
            <p className="mt-5 text-red-300">
              {error}
            </p>
          )}

          {weather1 &&
            weather2 && (
              <>
                <div className="grid md:grid-cols-2 gap-8 mt-12">

                  <CityCard
                    weather={weather1}
                  />

                  <CityCard
                    weather={weather2}
                  />

                </div>

                <ComparisonSection
                  weather1={weather1}
                  weather2={weather2}
                />
              </>
            )}

        </div>
      </div>
    </>
  );
}

function CityCard({ weather }) {
  const icon =
    weather.weather[0].icon;

  return (
    <div
      className="
      bg-white/10
      backdrop-blur-xl
      border border-white/20
      rounded-3xl
      p-6
      text-center
      shadow-2xl
    "
    >
      <h2 className="text-4xl font-bold">
        {weather.name}
      </h2>

      <img
        src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
        alt=""
        className="mx-auto"
      />

      <h1 className="text-7xl font-light">
        {Math.round(
          weather.main.temp
        )}
        °
      </h1>

      <p className="capitalize text-blue-100">
        {
          weather.weather[0]
            .description
        }
      </p>
    </div>
  );
}

function ComparisonSection({
  weather1,
  weather2,
}) {
  return (
    <div
      className="
      mt-12
      bg-white/10
      backdrop-blur-xl
      border border-white/20
      rounded-3xl
      p-8
    "
    >
      <h2 className="text-3xl font-bold mb-8">
        Detailed Comparison
      </h2>

      <ComparisonBar
        label="Temperature"
        value1={
          weather1.main.temp
        }
        value2={
          weather2.main.temp
        }
        unit="°C"
        city1={weather1.name}
        city2={weather2.name}
      />

      <ComparisonBar
        label="Humidity"
        value1={
          weather1.main.humidity
        }
        value2={
          weather2.main.humidity
        }
        unit="%"
        city1={weather1.name}
        city2={weather2.name}
      />

      <ComparisonBar
        label="Wind Speed"
        value1={
          weather1.wind.speed
        }
        value2={
          weather2.wind.speed
        }
        unit=" m/s"
        city1={weather1.name}
        city2={weather2.name}
      />

      <ComparisonBar
        label="Pressure"
        value1={
          weather1.main.pressure
        }
        value2={
          weather2.main.pressure
        }
        unit=" hPa"
        city1={weather1.name}
        city2={weather2.name}
      />
    </div>
  );
}

function ComparisonBar({
  label,
  value1,
  value2,
  unit,
  city1,
  city2,
}) {
  const max = Math.max(
    value1,
    value2
  );

  return (
    <div className="mb-8">

      <div className="flex justify-between mb-2">
        <h3 className="font-bold">
          {label}
        </h3>

        <span>
          {value1}
          {unit} vs {value2}
          {unit}
        </span>
      </div>

      <div className="space-y-3">

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>{city1}</span>
            <span>
              {value1}
              {unit}
            </span>
          </div>

          <div className="w-full bg-white/10 rounded-full h-4">
            <div
              className="
              bg-cyan-400
              h-4
              rounded-full
            "
              style={{
                width: `${
                  (value1 /
                    max) *
                  100
                }%`,
              }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>{city2}</span>
            <span>
              {value2}
              {unit}
            </span>
          </div>

          <div className="w-full bg-white/10 rounded-full h-4">
            <div
              className="
              bg-yellow-400
              h-4
              rounded-full
            "
              style={{
                width: `${
                  (value2 /
                    max) *
                  100
                }%`,
              }}
            />
          </div>
        </div>

        <p className="text-green-300 text-sm">
          Winner:{" "}
          {value1 > value2
            ? city1
            : city2}
        </p>

      </div>
    </div>
  );
}

export default Compare;