import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const slides = [
    "/slides/air1.jpg",
    "/slides/air2.jpg",
    "/slides/air3.jpg",
    "/slides/air4.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const goNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goPrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  // Auto slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, []);


  const [search, setSearch] = useState({
    from: "",
    to: "",
    date: "",
    airline: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearch({ ...search, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Search data:", search);
    navigate("/flights");
  };

  return (
      
    <div className="bg-gradient-to-b from-blue-500 to-blue-200 text-white min-h-screen flex flex-col items-center">
<div className="text-center my-10 px-4">
        <h1 className="text-5xl font-bold mb-4">Welcome to Airline Agency</h1>
        <p className="text-lg text-blue-100 max-w-2xl mx-auto">
          Book your next flight easily, track live flights, and find the perfect
          accommodation at your destination.
        </p>
      </div>


 
      <div className="w-full mt-4 px-4 my-10 ">
        <div className="relative w-full h-[300px] sm:h-[450px] overflow-hidden rounded-2xl shadow-xl">

    
          <img
            src={slides[currentIndex]}
            alt="Slide"
            className="w-full h-full object-cover transition-all duration-700"
          />

          <button
            onClick={goPrev}
            className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black/40 text-white p-3 rounded-full hover:bg-black/70 transition"
          >
            ❮
          </button>

  
          <button
            onClick={goNext}
            className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black/40 text-white p-3 rounded-full hover:bg-black/70 transition"
          >
            ❯
          </button>

      
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  currentIndex === index ? "bg-white" : "bg-white/40"
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>

     <form
  onSubmit={handleSubmit}
  className="backdrop-blur-xl bg-white/20 shadow-2xl rounded-2xl p-8 w-[90%] md:w-[60%] border border-white/30"
>
        <h2 className="text-2xl font-semibold mb-4 text-center text-blue-700">
          Search for Flights
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">From</label>
            <input
              type="text"
              name="from"
              placeholder="City of departure"
              value={search.from}
              onChange={handleChange}
              className="w-full mt-1 p-2 rounded bg-white/60 border border-white/50 focus:bg-white/80 focus:outline-none"

              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">To</label>
            <input
              type="text"
              name="to"
              placeholder="Destination city"
              value={search.to}
              onChange={handleChange}
             className="w-full mt-1 p-2 rounded bg-white/60 border border-white/50 focus:bg-white/80 focus:outline-none"

              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Date</label>
            <input
              type="date"
              name="date"
              value={search.date}
              onChange={handleChange}
              className="w-full mt-1 p-2 rounded bg-white/60 border border-white/50 focus:bg-white/80 focus:outline-none"

              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Airline</label>
            <select
              name="airline"
              value={search.airline}
              onChange={handleChange}
              className="w-full mt-1 p-2 rounded bg-white/60 border border-white/50 focus:bg-white/80 focus:outline-none"

            >
              <option value="">Choose airline</option>
              <option value="Qatar Airways">Qatar Airways</option>
              <option value="Emirates">Emirates</option>
              <option value="MEA">MEA</option>
              <option value="Turkish Airlines">Turkish Airlines</option>
            </select>
          </div>
        </div>

        <div className="text-center mt-6">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Search Flights
          </button>
        </div>
      </form>

      <div className="mt-10 flex flex-wrap justify-center gap-4 mb-10">
        <button
          onClick={() => navigate("/booking")}
          className="bg-blue-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-blue-500"
        >
          Book a Flight
        </button>

        <button
          onClick={() => navigate("/tracker")}
          className="bg-blue-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-blue-500"
        >
          Track Flight
        </button>

        <button
          onClick={() => navigate("/accommodation")}
          className="bg-blue-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-blue-500"
        >
          Find Accommodation
        </button>
      </div>
    </div>
  );
}

export default Home;
