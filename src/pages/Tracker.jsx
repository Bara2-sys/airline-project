import React, { useState } from 'react'
import flights from '../data/flights';

function Tracker() {
 const [flightNumber, setFlightNumber] = useState("");
  const [flightData, setFlightData] = useState(null);
  const [error, setError] = useState("");

  const handleTrack = (e) => {
    e.preventDefault();

    if (flightNumber.trim() === "") {
      setError("Please enter a flight number");
      setFlightData(null);
      return;
    }

    // Simulate searching for the flight number (like "AN-12345")
    // For demo, we check only local flights data by ID
    const foundFlight = flights.find(
      (f) => "AN-" + f.id === flightNumber.toUpperCase()
    );

    if (foundFlight) {
      // Simulated status generator
      const statuses = ["On Time", "Delayed", "Departed", "Landed"];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

      setFlightData({
        ...foundFlight,
        flightNumber: flightNumber.toUpperCase(),
        status: randomStatus,
        coordinates: {
          lat: (33.5 + Math.random()).toFixed(2),
          lon: (35.8 + Math.random()).toFixed(2),
        },
      });
      setError("");
    } else {
      setError("No flight found with this number.");
      setFlightData(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <h1 className="text-4xl font-bold text-blue-700 text-center mb-8">
        Flight Tracker
      </h1>

      {/* Form */}
      <form
        onSubmit={handleTrack}
        className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md"
      >
        <label className="block text-gray-700 font-medium mb-2">
          Enter Flight Number (Example: AN-1, AN-2)
        </label>
        <input
          type="text"
          value={flightNumber}
          onChange={(e) => setFlightNumber(e.target.value)}
          placeholder="Enter flight number"
          className="w-full p-2 border rounded mb-4"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded w-full hover:bg-blue-700 transition"
        >
          Track Flight
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <p className="text-center text-red-600 font-semibold mt-4">{error}</p>
      )}

      {/* Flight Info Display */}
      {flightData && (
        <div className="max-w-xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-6 border border-blue-200">
          <h2 className="text-2xl font-bold text-center text-blue-600 mb-4">
            Flight Details
          </h2>
          <p>
            <strong>Flight Number:</strong> {flightData.flightNumber}
          </p>
          <p>
            <strong>Airline:</strong> {flightData.airline}
          </p>
          <p>
            <strong>From:</strong> {flightData.from}
          </p>
          <p>
            <strong>To:</strong> {flightData.to}
          </p>
          <p>
            <strong>Date:</strong> {flightData.date}
          </p>
          <p>
            <strong>Time:</strong> {flightData.time}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`${
                flightData.status === "Delayed"
                  ? "text-red-500"
                  : "text-green-600"
              } font-semibold`}
            >
              {flightData.status}
            </span>
          </p>
          <hr className="my-4" />
          <p>
            <strong>Current Location:</strong> 🌍 Latitude{" "}
            {flightData.coordinates.lat}, Longitude {flightData.coordinates.lon}
          </p>

          {/* Simple fake map */}
          <div className="bg-blue-100 mt-4 rounded-lg h-48 flex items-center justify-center text-blue-600 font-semibold text-lg">
            ✈️ Plane currently flying over coordinates:
            <br />
            {flightData.coordinates.lat}°N, {flightData.coordinates.lon}°E
          </div>
        </div>
      )}
    </div>
  );
}

export default Tracker