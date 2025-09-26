import React, { useState } from 'react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="bg-white shadow-sm relative">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-xl font-bold text-purple-800">CS — Ticket System</div>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <a className="text-sm hover:underline" href="#">Home</a>
          <a className="text-sm hover:underline" href="#">FAQ</a>
          <a className="text-sm hover:underline" href="#">Changelog</a>
          <a className="text-sm hover:underline" href="#">Blog</a>
          <a className="text-sm hover:underline" href="#">Download</a>
          <a className="text-sm hover:underline" href="#">Contact</a>
          <button className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-lg text-sm">
            + New Ticket
          </button>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={toggleMenu}
            className="px-3 py-2 bg-purple-600 text-white rounded"
          >
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg z-50">
          <div className="px-6 py-4 space-y-4 border-t">
            <a className="block text-sm hover:underline py-2" href="#">Home</a>
            <a className="block text-sm hover:underline py-2" href="#">FAQ</a>
            <a className="block text-sm hover:underline py-2" href="#">Changelog</a>
            <a className="block text-sm hover:underline py-2" href="#">Blog</a>
            <a className="block text-sm hover:underline py-2" href="#">Download</a>
            <a className="block text-sm hover:underline py-2" href="#">Contact</a>
            <button className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-lg text-sm mt-2">
              + New Ticket
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}