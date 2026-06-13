import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import ForecastCard from "../components/ForecastCard";
import Favorites from "../components/Favorites";
import {
  getWeatherByCity,
  getForecastByCity,
  getWeatherByCoords,
} from "../services/weatherApi";

function Home() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [favorites, setFavorites] = useState(
    JSON.parse(
      localStorage.getItem("favorites")
    ) || []
  );

  const handleSearch = async (city) => {
    try {
      setLoading(true);
      setError("");

      const weatherData =
        await getWeatherByCity(city);

      const forecastData =
        await getForecastByCity(city);

      setWeather(weatherData);
      setForecast(forecastData);
    } catch (error) {
      setError("City not found");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const addFavorite = () => {
    if (!weather) return;

    if (
      favorites.includes(weather.name)
    )
      return;

    const updated = [
      ...favorites,
      weather.name,
    ];

    setFavorites(updated);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );
  };

  const removeFavorite = (city) => {
    const updated = favorites.filter(
      (item) => item !== city
    );

    setFavorites(updated);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );
  };

 useEffect(() => {
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      try {
        const lat =
          position.coords.latitude;

        const lon =
          position.coords.longitude;

        const data =
          await getWeatherByCoords(
            lat,
            lon
          );

        handleSearch(data.name);
      } catch (error) {
        handleSearch("Mumbai");
      }
    },
    () => {
      handleSearch("Mumbai");
    }
  );
}, []);

  const getBackground = () => {
    if (!weather)
      return "from-sky-500 to-blue-700";

    const condition =
      weather.weather[0].main.toLowerCase();

    if (condition.includes("clear"))
      return "from-cyan-400 to-blue-600";

    if (condition.includes("cloud"))
      return "from-slate-500 to-slate-700";

    if (condition.includes("rain"))
      return "from-gray-700 to-blue-900";

    if (condition.includes("snow"))
      return "from-gray-200 to-blue-300";

    return "from-sky-500 to-blue-700";
  };

  return (
    <>
      <Navbar />

      <div
        className={`min-h-screen bg-gradient-to-br ${getBackground()} text-white p-8`}
      >
        <div className="max-w-6xl mx-auto">

          <h1 className="text-6xl font-bold">
            ClimateIQ
          </h1>

          <p className="mt-3 text-xl text-blue-100">
            Smart Weather Intelligence Platform
          </p>

          <SearchBar
            onSearch={handleSearch}
          />

          {loading && (
            <p className="mt-6 text-xl">
              Loading...
            </p>
          )}

          {error && (
            <p className="mt-6 text-red-300">
              {error}
            </p>
          )}

          {weather && (
            <>
              <WeatherCard
                weather={weather}
              />

              <button
                onClick={addFavorite}
                className="
                  mt-5
                  bg-yellow-400
                  text-black
                  px-5
                  py-3
                  rounded-xl
                  font-bold
                  hover:bg-yellow-300
                "
              >
                ⭐ Add To Favorites
              </button>
            </>
          )}

          {forecast && (
            <ForecastCard
              forecast={forecast}
            />
          )}

          <Favorites
            favorites={favorites}
            onSelect={handleSearch}
            onRemove={removeFavorite}
          />

        </div>
      </div>
    </>
  );
}

export default Home;