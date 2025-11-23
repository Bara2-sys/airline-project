// import logo from './logo.svg';
import { Route, Router, Routes, useLocation } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Flights from './pages/Flights';
import Bookings from './pages/Bookings';
import Tracker from './pages/Tracker';
import Accommodation from './pages/Accommodation';
import About from './pages/About';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import { useEffect, useState } from 'react';
import PageLoader from './components/PageLoader';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/Login';
import Signup from './components/Signup';
import { AuthContext } from './components/AuthContext';

function App() {
   const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
  setLoading(true);
  const timer = setTimeout(() => {
    setLoading(false);
  }, 1800); // show loader for 1.8 sec (you can change)
  return () => clearTimeout(timer);
}, []);



  return (

     <>
      {loading && <PageLoader />}
    <div>
    
      <div className={`${loading ? "opacity-0" : "opacity-100"} transition-opacity duration-500`}>
        <Navbar/>
          <main className="flex-grow bg-gradient-to-b from-blue-50 to-white">
          <Routes>
            <Route  path="/" element={<Home />}/>
            <Route path="/flights" element={<Flights />} />
             <Route
    path="/booking"
    element={
      <ProtectedRoute>
        <Bookings />
      </ProtectedRoute>
    }
  />
           <Route
    path="/tracker"
    element={
      <ProtectedRoute>
        <Tracker />
      </ProtectedRoute>
    }
  />
             <Route
    path="/accommodation"
    element={
      <ProtectedRoute>
        <Accommodation />
      </ProtectedRoute>
    }
  />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

             <Route path="/auth/login" element={<Login />} />
  <Route path="/auth/signup" element={<Signup />} />
          </Routes>
        </main>
        <Footer/>
      </div>
   
      {/* <div className="text-center text-2xl font-bold text-blue-600">
       Airline System
    </div> */}

    </div>
     </>
  );
}

export default App; 
