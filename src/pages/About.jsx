import React from 'react'
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <h1 className="text-4xl font-bold text-blue-700 text-center mb-6">
        About AirNova Airlines
      </h1>

      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-8">
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>AirNova Airlines</strong> is a next-generation airline dedicated to
          providing world-class travel experiences across the globe. Our mission is to
          make air travel smarter, more comfortable, and environmentally responsible.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          With a growing network of destinations, our modern fleet offers luxurious
          seating, in-flight entertainment, and seamless digital ticketing. Whether you
          are traveling for business or leisure, AirNova ensures that your journey is
          as enjoyable as your destination.
        </p>

        <h2 className="text-2xl font-semibold text-blue-600 mt-8 mb-3">
          Our Mission
        </h2>
        <p className="text-gray-700">
          To connect people, cultures, and opportunities while maintaining the highest
          standards of safety and sustainability.
        </p>

        <h2 className="text-2xl font-semibold text-blue-600 mt-8 mb-3">
        Our Fleet
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Airbus A350 – Long Haul Comfort</li>
          <li>Boeing 787 Dreamliner – Eco Efficiency</li>
          <li>Airbus A320neo – Regional Connectivity</li>
        </ul>

        <h2 className="text-2xl font-semibold text-blue-600 mt-8 mb-3">
        Sustainability Commitment
        </h2>
        <p className="text-gray-700">
          AirNova is committed to reducing its carbon footprint through innovative
          fuel technologies, waste reduction, and eco-friendly partnerships across the
          aviation industry.
        </p>
      </div>
    </div>
  );
}

export default About