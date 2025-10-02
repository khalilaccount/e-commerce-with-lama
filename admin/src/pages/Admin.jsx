import React from "react";
import Sidebar from "../components/Sidebar";

const Admin = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-16 mt-8 ">
      <div className="flex">
        {/* Sidebar - now fixed and full height */}
        <Sidebar />
        {/* Main Content - adjusted for sidebar */}
        <div className="flex-1 ml-64">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">
              Admin Dashboard
            </h1>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600">
                Welcome to your admin dashboard. Use the sidebar to manage
                products.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
