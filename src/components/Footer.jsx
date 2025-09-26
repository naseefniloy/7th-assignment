import React from 'react'
export default function Footer() {
  return (
    <footer className="bg-black text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <h3 className="font-bold text-lg">CS — Ticket System</h3>
          <p className="text-sm mt-2 text-gray-300">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        </div>
        <div>
          <h4 className="font-semibold">Company</h4>
          <ul className="text-sm mt-2 space-y-1 text-gray-300">
            <li>About Us</li>
            <li>Our Mission</li>
            <li>Contact Sales</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Services</h4>
          <ul className="text-sm mt-2 space-y-1 text-gray-300">
            <li>Products & Services</li>
            <li>Customer Stories</li>
            <li>Download Apps</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Information</h4>
          <ul className="text-sm mt-2 space-y-1 text-gray-300">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Join Us</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 py-6">
        <p className="text-center text-sm text-gray-400">© 2025 CS — Ticket System. All rights reserved.</p>
      </div>
    </footer>
  )
}