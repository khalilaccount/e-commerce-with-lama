import React from "react";
import { Link } from "react-router-dom";
import { CirclePlus } from "lucide-react";
import { NotebookTabs } from "lucide-react";

const Sidebar = () => {
  return (
    <div className="w-64 bg-white shadow-lg left-0 top-16 ">
      {" "}
      {/* Added h-screen, fixed, and top-16 */}
      <h2 className="text-lg font-semibold text-white mb-6 px-8 py-4  bg-gray-700">
        Admin Menu
      </h2>
      <div className="px-4 space-y-2">
        <Link to="/addproduct">
          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200 group">
            <CirclePlus className="h-5 w-5 text-gray-600 group-hover:text-blue-600" />
            <p className="text-gray-700 group-hover:text-blue-600 font-medium">
              Add Product
            </p>
          </div>
        </Link>

        <Link to="/listproduct">
          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200 group">
            <NotebookTabs className="h-5 w-5 text-gray-600 group-hover:text-blue-600" />
            <p className="text-gray-700 group-hover:text-blue-600 font-medium">
              Product List
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
