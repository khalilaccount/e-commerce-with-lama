import {
  FaPinterest,
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa6";
import footer_logo from "../assets/Frontend_Assets/logo.png"; // adjust path if needed

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10 items-center">
        {/* Logo + Name */}
        <div className="flex items-center gap-3 justify-center md:justify-start">
          <img
            src={footer_logo}
            alt="Logo"
            className="h-10 w-10 object-contain"
          />
          <h1 className="text-2xl font-bold text-white">SHOPPER</h1>
        </div>

        {/* Navigation Links */}
        <ul className="flex flex-wrap justify-center gap-6 text-sm md:justify-center">
          <li className="hover:text-white cursor-pointer">Company</li>
          <li className="hover:text-white cursor-pointer">Products</li>
          <li className="hover:text-white cursor-pointer">Offices</li>
          <li className="hover:text-white cursor-pointer">About</li>
          <li className="hover:text-white cursor-pointer">Contact</li>
        </ul>

        {/* Social Media */}
        <ul className="flex justify-center gap-6 text-lg md:justify-end">
          <li className="hover:text-white cursor-pointer">
            <FaPinterest />
          </li>
          <li className="hover:text-white cursor-pointer">
            <FaFacebook />
          </li>
          <li className="hover:text-white cursor-pointer">
            <FaInstagram />
          </li>
          <li className="hover:text-white cursor-pointer">
            <FaWhatsapp />
          </li>
        </ul>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-8"></div>

      {/* Copyright */}
      <p className="text-center text-sm text-gray-500 mt-4">
        © {new Date().getFullYear()} Shopper. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
