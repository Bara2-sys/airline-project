import React from 'react'

function Footer() {
  return (
     <footer className="bg-blue-600 text-white text-center py-3 mt-6">
      © {new Date().getFullYear()} Airline – All Rights Reserved
    </footer>
  )
}

export default Footer