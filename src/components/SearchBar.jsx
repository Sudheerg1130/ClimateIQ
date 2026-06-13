import { useState } from "react";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city.trim()) return;

    onSearch(city);
    setCity("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 mt-6"
    >
      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) =>
          setCity(e.target.value)
        }
         className="p-3 rounded-xl text-black w-72 outline-none"
      />

      <button
       className="bg-white text-blue-600 px-5 py-3 rounded-xl font-semibold hover:scale-105 transition"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;