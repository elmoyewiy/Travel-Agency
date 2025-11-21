"use client";

import { Menu, Plane, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Plane className="h-6 w-6 text-teal-600" />
            <span className="text-2xl font-bold text-gray-800">TravVoyage</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className="text-gray-700 hover:text-teal-600 transition"
            >
              Home
            </a>
            <a
              href="#services"
              className="text-gray-700 hover:text-teal-600 transition"
            >
              Services
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-teal-600 transition"
            >
              About
            </a>
            <a
              href="#destinations"
              className="text-gray-700 hover:text-teal-600 transition"
            >
              Destinations
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-teal-600 transition"
            >
              Contact
            </a>
            <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition">
              Book Now
            </button>
          </div>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <a
                href="#home"
                className="text-gray-700 hover:text-teal-600 transition"
              >
                Home
              </a>
              <a
                href="#services"
                className="text-gray-700 hover:text-teal-600 transition"
              >
                Services
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-teal-600 transition"
              >
                About
              </a>
              <a
                href="#destinations"
                className="text-gray-700 hover:text-teal-600 transition"
              >
                Destinations
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-teal-600 transition"
              >
                Contact
              </a>
              <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition w-full">
                Book Now
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
