import React, { useState } from 'react'
import { useLocation } from 'react-router-dom';
import flights from '../data/flights';

function Bookings() {
   const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const flightId = queryParams.get("id");
  const flight = flights.find((f) => f.id === parseInt(flightId));

  const [form, setForm] = useState({
    name: "",
    passport: "",
    seatClass: "Economy",
  });

  const [ticket, setTicket] = useState(null);

  // Update form data
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Handle booking submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.passport) {
      alert("Please fill all fields!");
      return;
    }

    const ticketData = {
      ...form,
      flight: flight || {
        airline: "Custom Flight",
        from: "Unknown",
        to: "Unknown",
        date: "N/A",
        time: "N/A",
      },
      ticketNumber: "AN-" + Math.floor(Math.random() * 90000 + 10000),
      bookingDate: new Date().toLocaleString(),
    };

    setTicket(ticketData);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <h1 className="text-4xl font-bold text-blue-700 text-center mb-8">
        Book Your Flight
      </h1>

      {!ticket ? (
        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto bg-white p-8 shadow-md rounded-xl"
        >
          <h2 className="text-2xl font-semibold mb-4 text-center text-blue-600">
            Passenger Information
          </h2>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">
              Passport Number
            </label>
            <input
              type="text"
              name="passport"
              value={form.passport}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              placeholder="Enter passport number"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">
              Seat Class
            </label>
            <select
              name="seatClass"
              value={form.seatClass}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            >
              <option value="Economy">Economy</option>
              <option value="Business">Business</option>
              <option value="First Class">First Class</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
          >
            Confirm Booking
          </button>
        </form>
      ) : (
        <div className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-8 text-gray-800 mt-8 border border-blue-300">
          <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
            Your Ticket Details
          </h2>

          <p><strong>Ticket Number:</strong> {ticket.ticketNumber}</p>
          <p><strong>Name:</strong> {ticket.name}</p>
          <p><strong>Passport:</strong> {ticket.passport}</p>
          <p><strong>Seat Class:</strong> {ticket.seatClass}</p>
          <hr className="my-4" />
          <p><strong>Airline:</strong> {ticket.flight.airline}</p>
          <p><strong>From:</strong> {ticket.flight.from}</p>
          <p><strong>To:</strong> {ticket.flight.to}</p>
          <p><strong>Date:</strong> {ticket.flight.date}</p>
          <p><strong>Time:</strong> {ticket.flight.time}</p>
          <p><strong>Booking Date:</strong> {ticket.bookingDate}</p>

          <div className="text-center mt-6">
            <button
              onClick={handlePrint}
              className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600"
            >
              Print Ticket
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


export default Bookings