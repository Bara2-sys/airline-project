// import { Link } from "react-router-dom";

// function Navbar(){
//     return(
//         <nav className="bg-blue-600 text-white flex justify-between px-6 py-3 shadow">
//         <div className="text-xl font-bold">Airline Agency</div>
//         <div className="space-x-4">
//         <div className="space-x-4">
//   <Link to="/" className="hover:text-yellow-300 transition duration-200">Home</Link>
//   <Link to="/flights" className="hover:text-yellow-300 transition duration-200">Flights</Link>
//   <Link to="/booking" className="hover:text-yellow-300 transition duration-200">Booking</Link>
//   <Link to="/tracker" className="hover:text-yellow-300 transition duration-200">Tracker</Link>
//   <Link to="/accommodation" className="hover:text-yellow-300 transition duration-200">Stay</Link>
//   <Link to="/about" className="hover:text-yellow-300 transition duration-200">About</Link>
//   <Link to="/contact" className="hover:text-yellow-300 transition duration-200">Contact</Link>
// </div>
//         </div>
//         </nav>

//     );
// }
// export default Navbar;


import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-blue-600 text-white flex justify-between items-center px-6 py-3 shadow">
      
      {/* Logo */}
      <div className="text-xl font-bold tracking-wide">
        Airline Agency
      </div>

      {/* Links */}
      <div className="flex items-center space-x-6">

        <Link to="/" className="hover:text-yellow-300 transition duration-200">Home</Link>
        <Link to="/flights" className="hover:text-yellow-300 transition duration-200">Flights</Link>
        <Link to="/booking" className="hover:text-yellow-300 transition duration-200">Booking</Link>
        <Link to="/tracker" className="hover:text-yellow-300 transition duration-200">Tracker</Link>
        <Link to="/accommodation" className="hover:text-yellow-300 transition duration-200">Stay</Link>
        <Link to="/about" className="hover:text-yellow-300 transition duration-200">About</Link>
        <Link to="/contact" className="hover:text-yellow-300 transition duration-200">Contact</Link>

        {/* If user is logged in */}
        {user && (
          <span className="font-semibold text-yellow-300">
            Welcome, {user.name.split(" ")[0]}
          </span>
        )}

        {/* Auth Button */}
        {user ? (
          <button
            onClick={logout}
            className="bg-white text-blue-600 px-3 py-1 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/auth/login"
            className="bg-white/20 px-4 py-1 rounded-lg hover:bg-white/30 transition"
          >
            Login
          </Link>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
