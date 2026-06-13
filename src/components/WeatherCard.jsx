function WeatherCard({ weather }) {
  if (!weather) return null;

  const icon = weather.weather[0].icon;

  const sunrise = new Date(
    weather.sys.sunrise * 1000
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const sunset = new Date(
    weather.sys.sunset * 1000
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="max-w-5xl mx-auto mt-10">

      <div
        className="
        rounded-[32px]
        bg-white/10
        backdrop-blur-xl
        border border-white/20
        shadow-2xl
        p-8
        text-white
      "
      >
        <div className="flex flex-col lg:flex-row justify-between items-center">

          <div>
            <h2 className="text-5xl font-bold">
              {weather.name}
            </h2>

            <p className="text-xl mt-2 capitalize text-blue-100">
              {weather.weather[0].description}
            </p>

            <h1 className="text-8xl font-light mt-4">
              {Math.round(weather.main.temp)}°
            </h1>

            <p className="text-lg mt-2">
              Feels Like{" "}
              {Math.round(
                weather.main.feels_like
              )}
              °
            </p>
          </div>

          <img
            src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
            alt="weather"
            className="w-52 h-52"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">

          <InfoCard
            title="Humidity"
            value={`${weather.main.humidity}%`}
          />

          <InfoCard
            title="Wind Speed"
            value={`${weather.wind.speed} m/s`}
          />

          <InfoCard
            title="Pressure"
            value={`${weather.main.pressure} hPa`}
          />

          <InfoCard
            title="Visibility"
            value={`${weather.visibility / 1000} km`}
          />

          <InfoCard
            title="Sunrise"
            value={sunrise}
          />

          <InfoCard
            title="Sunset"
            value={sunset}
          />

          <InfoCard
            title="Clouds"
            value={`${weather.clouds.all}%`}
          />

          <InfoCard
            title="Max Temp"
            value={`${Math.round(
              weather.main.temp_max
            )}°`}
          />

        </div>
      </div>
    </div>
  );
}

function InfoCard({
  title,
  value,
}) {
  return (
    <div
      className="
      bg-white/10
      backdrop-blur-lg
      rounded-2xl
      p-5
      hover:scale-105
      transition
      duration-300
    "
    >
      <p className="text-sm text-blue-100">
        {title}
      </p>

      <h3 className="text-2xl font-bold mt-2">
        {value}
      </h3>
    </div>
  );
}

export default WeatherCard;