function Favorites({
  favorites,
  onSelect,
  onRemove,
}) {
  if (favorites.length === 0) {
    return (
      <div className="mt-10">
        <h2 className="text-3xl font-bold mb-4">
          ⭐ Favorite Cities
        </h2>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-5">
          <p className="text-blue-100">
            No favorite cities added yet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold mb-4">
        ⭐ Favorite Cities
      </h2>

      <div className="flex flex-wrap gap-4">
        {favorites.map((city) => (
          <div
            key={city}
            className="
              bg-white/10
              backdrop-blur-lg
              border border-white/20
              rounded-2xl
              px-5
              py-3
              flex
              items-center
              gap-3
              hover:scale-105
              transition
              duration-300
            "
          >
            <button
              onClick={() =>
                onSelect(city)
              }
              className="
                font-semibold
                text-white
                hover:text-yellow-300
              "
            >
              📍 {city}
            </button>

            <button
              onClick={() =>
                onRemove(city)
              }
              className="
                text-red-300
                hover:text-red-500
                font-bold
              "
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;