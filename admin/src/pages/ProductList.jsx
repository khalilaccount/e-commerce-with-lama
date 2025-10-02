import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { Trash2, Edit, Search, Filter } from "lucide-react";
import Sidebar from "../components/Sidebar";

const ProductList = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch products on component mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/products");
        setAllProducts(res.data);
        console.log("Products from API:", res.data);
      } catch (err) {
        setError("Failed to fetch products");
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Handle remove product
  const handleRemove = async (productId) => {
    if (window.confirm("Are you sure you want to remove this product?")) {
      try {
        await axios.delete(`http://localhost:5000/products/${productId}`);
        setAllProducts(
          (prev) => prev.filter((product) => product._id !== productId) // ✅ use _id
        );
      } catch (err) {
        setError("Failed to remove product");
        console.error("Error removing product:", err);
      }
    }
  };

  const handleEdit = async (productId, updatedData) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/products/${productId}`,
        updatedData
      );
      console.log("Product updated:", res.data);

      // Update the local state
      setAllProducts((prev) =>
        prev.map((p) => (p._id === productId ? res.data.product : p))
      );
    } catch (err) {
      console.error("Failed to update product:", err);
    }
  };

  // Filter products based on search term
  const filteredProducts = allProducts.filter(
    (product) =>
      product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16 ml-64">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16 ml-64">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16 flex flex-col lg:flex-row lg:space-x-4">
      <div className="w-full lg:w-64 bg-white shadow-lg pt-6 jus">
        <Sidebar />
      </div>
      <div className="min-h-screen bg-gray-50 pt-16 ml-64 ">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4 sm:mb-0">
              Product List
            </h1>
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {filteredProducts.length} product
              {filteredProducts.length !== 1 ? "s" : ""}
            </span>
          </div>

          {/* Search and Filter Bar */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search products by name or category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter className="h-4 w-4" />
                Filter
              </button>
            </div>
          </div>

          {/* Products Table */}
          <div className="overflow-x-auto">
            <div className="min-w-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200 font-semibold text-gray-700 text-sm">
                <div className="col-span-4">Product</div>
                <div className="col-span-2 text-right">Old Price</div>
                <div className="col-span-2 text-right">New Price</div>
                <div className="col-span-2">Category</div>
                <div className="col-span-2 text-center">Actions</div>
              </div>

              {/* Table Body */}
              <div className="divide-y divide-gray-200">
                {filteredProducts.length === 0 ? (
                  <div className="px-6 py-12 text-center">
                    <p className="text-gray-500 text-lg">No products found</p>
                    <p className="text-gray-400 text-sm mt-2">
                      {searchTerm
                        ? "Try adjusting your search terms"
                        : "Start by adding your first product"}
                    </p>
                  </div>
                ) : (
                  filteredProducts.map((product, index) => (
                    <div
                      key={product.id || index}
                      className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-gray-50 transition-colors"
                    >
                      {/* Product Name & Image */}
                      <div className="col-span-4 flex items-center gap-3">
                        {product.image_url &&
                        product.image_url.trim() !== "" ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="h-12 w-12 object-cover rounded-lg border border-gray-200"
                          />
                        ) : (
                          <p className="text-xs text-gray-400">No image</p>
                        )}
                        <div>
                          <p className="font-medium text-gray-900">
                            {product.name}
                          </p>
                        </div>
                      </div>

                      {/* Old Price */}
                      <div className="col-span-2 flex items-center justify-end">
                        <span className="text-gray-500 line-through">
                          ${product.old_price}
                        </span>
                      </div>

                      {/* New Price */}
                      <div className="col-span-2 flex items-center justify-end">
                        <span className="font-semibold text-green-600">
                          ${product.new_price}
                        </span>
                      </div>

                      {/* Category */}
                      <div className="col-span-2 flex items-center">
                        <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full capitalize">
                          {product.category}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="col-span-2 flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleRemove(product._id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Remove product"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>

                        <button
                          onClick={() =>
                            handleEdit(product._id, {
                              name: "New Name",
                              category: "Men",
                            })
                          }
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit product"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
