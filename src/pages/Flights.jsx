import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import flights from '../data/flights';

function Flights() {
    const navigate = useNavigate();
    const [filter,setFilter] = useState("");

    const filteredFlights =
    filter === ""
      ? flights
      : flights.filter((f) =>
          f.airline.toLowerCase().includes(filter.toLowerCase())
        );

        
  return (
   <div className="min-h-screen bg-gray-100 py-10 px-4">
    <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
        Available Flights
      </h1>
      <div className="text-center mb-6">
        <label className="text-gray-700 font-medium">Filter by Airline: </label>
        <select
          onChange={(e) => setFilter(e.target.value)}
          className="ml-2 p-2 rounded border"
        >
          <option value="">All</option>
          <option value="Qatar Airways">Qatar Airways</option>
          <option value="Emirates">Emirates</option>
          <option value="MEA">MEA</option>
          <option value="Turkish Airlines">Turkish Airlines</option>
        </select>
      </div>

       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFlights.map((flight) => (
            <div key={flight.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
             <h2 className="text-xl font-bold text-blue-600 mb-2">
              {flight.airline}
            </h2>
            <p>
              <strong>From:</strong> {flight.from}
            </p>
            <p>
              <strong>To:</strong> {flight.to}
            </p>
            <p>
              <strong>Date:</strong> {flight.date}
            </p>
            <p>
              <strong>Time:</strong> {flight.time}
            </p>
            <p>
              <strong>Duration:</strong> {flight.duration}
            </p>
            <p className="text-green-700 font-semibold mt-2">
              ${flight.price}
            </p>
            <button
              onClick={() => navigate(`/booking?id=${flight.id}`)}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Book Now
            </button>

            </div>
        ))}
      </div>
    </div>
  );
}

export default Flights