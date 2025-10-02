import { useState } from "react";
import logo from "../assets/Frontend_Assets/logo.png";
import cart_icon from "../assets/Frontend_Assets/cart_icon.png";
import { Menu, X } from "lucide-react"; // Burger menu icons
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../content/ShopContent";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { getCartCount } = useContext(ShopContext);
  const navLinks = [
    { name: "Shop", path: "/" },
    { name: "Men", path: "/men" },
    { name: "Women", path: "/women" },
    { name: "Kids", path: "/kids" },
  ];
  const [count, setCount] = useState(0);

  const addItem = () => {
    setCount(count + 1);
  };

  return (
    <div className="w-full fixed top-0 left-0 z-50 bg-white/90 backdrop-blur-md shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <Link to="/">
          <div className="flex items-center gap-2">
            <img src={logo} alt="logo" className="h-8 w-8 object-contain" />
            <span className="logo-name text-xl font-bold">E-SHOP</span>
          </div>
        </Link>

        {/* Menu for large screens */}
        <ul className="hidden md:flex gap-12 font-medium">
          {navLinks.map((link, index) => (
            <motion.li
              key={link.name}
              className="cursor-pointer"
              whileHover={{ scale: 1.1, color: "#525252" }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              <Link to={link.path}>{link.name}</Link>
            </motion.li>
          ))}
        </ul>
        {/* Right side */}
        <div className="flex items-center gap-8">
          <Link to="/login">
            <button className="hidden md:inline-block px-4 py-2 border rounded-lg hover:bg-gray-100">
              Login
            </button>
          </Link>

          <div className="relative">
            <Link to="/cart">
              <div className="relative cursor-pointer">
                <img src={cart_icon} alt="Cart" className="h-6 w-6" />
                {getCartCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {getCartCount()}
                  </span>
                )}
              </div>
            </Link>

            {count > 0 && (
              <div className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {count}
              </div>
            )}
          </div>

          {/* Burger menu button (only visible on md and smaller) */}
          <button
            className="md:hidden cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Dropdown menu for small/medium screens */}
      {isOpen && (
        <div className="md:hidden absolute top-[62px] left-0 w-full bg-white/90 backdrop-blur-md shadow-md z-50">
          <ul className="flex flex-col items-center gap-6 font-medium py-4">
            {navLinks.map((link, index) => (
              <motion.li
                key={link.name}
                className="cursor-pointer"
                whileHover={{ scale: 1.1, color: "#525252" }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
              >
                <Link to={link.path}>{link.name}</Link>
              </motion.li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
