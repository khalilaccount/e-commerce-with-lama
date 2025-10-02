import React from "react";
import { useState } from "react";
import { CloudUpload, Sidebar as SidebarIcon } from "lucide-react";
import Sidebar from "../components/Sidebar";
import axios from "axios";

const AddProduct = () => {
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [productlist, setProductList] = useState({
    name: "",
    image: "",
    category: "",
    new_price: "",
    old_price: "",
  });

  const imageHandler = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setProductList((prev) => ({
        ...prev,
        image: file.name,
      }));
    }
  };

  const ChangeHandler = (e) => {
    const { name, value } = e.target;
    setProductList((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1️⃣ Upload the image
      const formData = new FormData();
      formData.append("product", image);

      const uploadRes = await axios.post(
        "http://localhost:5000/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      const imageUrl = uploadRes.data.image_url; // get uploaded image URL

      // 2️⃣ Send product data to backend
      const productData = { ...productlist, image_url: imageUrl };

      const res = await axios.post(
        "http://localhost:5000/addproduct",
        productData
      );

      console.log("Product saved:", res.data);

      // Reset form after submission
      setProductList({
        name: "",
        image: "",
        category: "",
        new_price: "",
        old_price: "",
      });
      setImage(null);
      setImagePreview("");
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16 flex flex-col lg:flex-row lg:space-x-4">
      <div className="w-full lg:w-64 bg-white shadow-lg pt-6 jus">
        <Sidebar />
      </div>
      <div className="flex-1 max-w-4xl mx-auto">
        <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Add New Product
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Image Upload Section */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                <input
                  type="file"
                  id="image-upload"
                  accept="image/*"
                  onChange={imageHandler}
                  className="hidden"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  {imagePreview ? (
                    <div className="flex flex-col items-center">
                      <img
                        src={imagePreview}
                        alt="Product preview"
                        className="h-48 w-48 object-cover rounded-lg mx-auto mb-4"
                      />
                      <p className="text-sm text-gray-600">
                        Click to change image
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <CloudUpload className="h-16 w-16 text-gray-400 mb-4" />
                      <p className="text-lg font-medium text-gray-700 mb-2">
                        Upload Product Image
                      </p>
                      <p className="text-sm text-gray-500">
                        Click to browse or drag and drop
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        PNG, JPG, JPEG up to 10MB
                      </p>
                    </div>
                  )}
                </label>
              </div>

              {/* Product Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Product Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={productlist.name}
                  onChange={ChangeHandler}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  placeholder="Enter product name"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label
                  htmlFor="category"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={productlist.category}
                  onChange={ChangeHandler}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2  focus:ring-gray-500 focus:border-gray-500"
                  required
                >
                  <option value="">Select a category</option>
                  <option value="men">Men</option>
                  <option value="women">Women</option>
                  <option value="kids">Kids</option>
                </select>
              </div>

              {/* Price Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="old_price"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Original Price ($)
                  </label>
                  <input
                    type="number"
                    id="old_price"
                    name="old_price"
                    value={productlist.old_price}
                    onChange={ChangeHandler}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2  focus:ring-gray-500 focus:border-gray-500"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="new_price"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Sale Price ($)
                  </label>
                  <input
                    type="number"
                    id="new_price"
                    name="new_price"
                    value={productlist.new_price}
                    onChange={ChangeHandler}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2  focus:ring-gray-500 focus:border-gray-500"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="bg-gray-900 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 transition-colors cursor-pointer"
                >
                  Add Product
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
