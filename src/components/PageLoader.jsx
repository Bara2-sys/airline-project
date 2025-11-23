import React from "react";
import "./loader.css"; // you will create this file

function PageLoader() {
  return (
    <div className="fixed inset-0 bg-white flex justify-center items-center z-50">
      <div className="relative w-48 h-48">
        <img
          src="/earth.png"
          alt="earth"
          className="w-full h-full rounded-full animate-spin-slow"
        />

        <img
          src="/airplane.png"
          alt="airplane"
          className="absolute w-12 h-12 animate-orbit"
          style={{ top: "-20px", left: "50%", transform: "translateX(-50%)" }}
        />
      </div>
    </div>
  );
}

export default PageLoader;
