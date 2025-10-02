import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="login-page flex items-center justify-center min-h-screen px-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md shadow-gray-400">
        {/* Title */}
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Sign Up
        </h2>

        {/* Form */}
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border rounded-lg px-4 py-2 focus:ring-1 focus:ring-red-300 outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border rounded-lg px-4 py-2 focus:ring-1 focus:ring-red-300 outline-none"
          />
          <input
            type="password"
            placeholder="Your Password"
            className="border rounded-lg px-4 py-2 focus:ring-1 focus:ring-red-300 outline-none"
          />
        </div>

        {/* Terms and Policy */}
        <div className="flex items-center gap-2 mt-4">
          <input type="checkbox" id="terms" className="h-4 w-4" />
          <label htmlFor="terms" className="text-sm text-gray-600">
            I agree to the{" "}
            <Link to="/terms" className="text-red-700 hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link to="/terms#privacy" className="text-red-700 hover:underline">
              Privacy Policy
            </Link>
          </label>
        </div>

        {/* Continue Button */}
        <button className="w-full bg-red-600 text-white py-2 rounded-lg mt-6 hover:bg-red-700 transition cursor-pointer">
          Continue
        </button>

        {/* Already have an account */}
        <p className="text-sm text-gray-600 text-center mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-red-600 hover:underline cursor-pointer"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
