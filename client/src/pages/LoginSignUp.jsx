import React from "react";

const LoginSignUp = () => {
  return (
    <div className="login-page flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-md rounded-2xl p-8 w-full max-w-md">
        {/* Title */}
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Sign Up
        </h2>

        {/* Form */}
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <input
            type="password"
            placeholder="Your Password"
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Terms and Policy */}
        <div className="flex items-center gap-2 mt-4">
          <input type="checkbox" id="terms" className="h-4 w-4" />
          <label htmlFor="terms" className="text-sm text-gray-600">
            I agree to the{" "}
            <a href="/terms" className="text-blue-500 hover:underline">
              Terms
            </a>{" "}
            and{" "}
            <a href="/policy" className="text-blue-500 hover:underline">
              Privacy Policy
            </a>
          </label>
        </div>

        {/* Continue Button */}
        <button className="w-full bg-blue-500 text-white py-2 rounded-lg mt-6 hover:bg-blue-600 transition">
          Continue
        </button>

        {/* Already have an account */}
        <p className="text-sm text-gray-600 text-center mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginSignUp;
