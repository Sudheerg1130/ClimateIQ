function ForecastCard({ forecast }) {
  if (!forecast) return null;

  const dailyForecast = forecast.list
    .filter((_, index) => index % 8 === 0)
    .slice(0, 5);

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold">
          5-Day Forecast
        </h2>

        <span className="text-blue-100">
          Upcoming Weather
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">

        {dailyForecast.map((item, index) => {
          const day = new Date(
            item.dt * 1000
          ).toLocaleDateString(
            "en-US",
            {
              weekday: "short",
            }
          );

          const icon =
            item.weather[0].icon;

          return (
            <div
              key={index}
              className="
                bg-white/10
                backdrop-blur-xl
                border border-white/20
                rounded-3xl
                p-6
                text-center
                shadow-xl
                hover:scale-105
                hover:bg-white/15
                transition-all
                duration-300
              "
            >
              <h3 className="text-xl font-semibold mb-2">
                {day}
              </h3>

              <img
                src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                alt="weather"
                className="mx-auto"
              />

              <h2 className="text-4xl font-bold">
                {Math.round(
                  item.main.temp
                )}
                °
              </h2>

              <p className="capitalize mt-2 text-blue-100">
                {
                  item.weather[0]
                    .description
                }
              </p>

              <div className="mt-5 space-y-2 text-sm text-blue-100">

                <p>
                  💧 Humidity:
                  {" "}
                  {item.main.humidity}%
                </p>

                <p>
                  🌬 Wind:
                  {" "}
                  {item.wind.speed} m/s
                </p>

                <p>
                  🌡 Feels Like:
                  {" "}
                  {Math.round(
                    item.main.feels_like
                  )}
                  °
                </p>

              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
}

export default ForecastCard;