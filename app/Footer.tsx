import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="hover:text-teal-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-teal-400 transition">
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#destinations"
                  className="hover:text-teal-400 transition"
                >
                  Destinations
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-teal-400 transition">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-xl font-bold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-teal-400" />
                <span>boyeadisa@gmail.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-teal-400" />
                <span>+234 (81) 39060492</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-teal-400" />
                <span>123 Travel Street, NY 10001</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-teal-600 transition"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-teal-600 transition"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-teal-600 transition"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500">
            © 2025 TravVoyage. All rights reserved. | Crafted with ❤️ for
            travelers
          </p>
        </div>
      </div>
    </footer>
  );
}
