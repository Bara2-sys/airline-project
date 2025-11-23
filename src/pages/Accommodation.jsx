import React, { useState } from 'react'
import hotels from '../data/hotels';

function Accommodation() {
  const [searchCity, setSearchCity] = useState("");
  const [filteredHotels, setFilteredHotels] = useState(hotels);

  const handleSearch = (e) => {
    e.preventDefault();
    const results = hotels.filter((h) =>
      h.city.toLowerCase().includes(searchCity.toLowerCase())
    );
    setFilteredHotels(results);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <h1 className="text-4xl font-bold text-blue-700 text-center mb-8">
        Find Hotels & Apartments
      </h1>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="max-w-lg mx-auto bg-white shadow-md rounded-xl p-6 flex items-center justify-between"
      >
        <input
          type="text"
          placeholder="Enter destination city"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          className="w-3/4 p-2 border rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      {/* No results */}
      {filteredHotels.length === 0 && (
        <p className="text-center text-gray-600 mt-6">
          No accommodation found for this destination.
        </p>
      )}

      {/* Results Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {filteredHotels.map((hotel) => (
          <div
            key={hotel.id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={hotel.image}
              alt={hotel.name}
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-blue-600 mb-2">
                {hotel.name}
              </h2>
              <p className="text-gray-700">
                <strong>City:</strong> {hotel.city}
              </p>
              <p className="text-gray-700">
                <strong>Type:</strong> {hotel.type}
              </p>
              <p className="text-green-700 font-semibold mt-1">
                ${hotel.price}/night
              </p>
              <p className="text-yellow-500">
                ⭐ {hotel.rating} / 5.0
              </p>
              <button className="mt-3 bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Accommodation