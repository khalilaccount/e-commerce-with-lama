import React from "react";
import { useCart } from "../content/ShopContent";

const Cart = () => {
  const { cartItems, getCartCount, removeItem } = useCart();

  return (
    <div className="max-w-4xl mx-auto p-6 mt-20">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Shopping Cart ({getCartCount()}{" "}
          {getCartCount() === 1 ? "item" : "items"})
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600"></div>
      </div>

      {/* Empty State */}
      {cartItems.length === 0 && (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-xl text-gray-600 font-medium">
            Your cart is empty
          </p>
          <p className="text-gray-500 mt-2">
            Start adding some items to see them here!
          </p>
        </div>
      )}

      {/* Cart Items */}
      {cartItems.length > 0 && (
        <div className="space-y-4">
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                {/* Item Info */}
                <div className="flex-1 flex items-center gap-4">
                  {/* Item Image */}
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name || `Item #${item.id}`}
                      className="w-12 h-12 object-cover rounded-xl"
                    />
                  </div>

                  {/* Item Details */}
                  <div>
                    <p className="text-lg font-semibold text-gray-900">
                      {item.name || `Item #${item.id}`}
                    </p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-800 text-sm font-medium">
                        Size: {item.size}
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
                        Qty: {item.quantity}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeItem(item.id, item.size)}
                  className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors duration-200 group"
                >
                  <span className="text-lg group-hover:scale-110 transition-transform">
                    ×
                  </span>
                  <span className="font-medium">Remove</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cart Summary (when items exist) */}
      {cartItems.length > 0 && (
        <div className="mt-8 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Total items in cart:</p>
              <p className="text-2xl font-bold text-gray-900">
                {getCartCount()} items
              </p>
            </div>
            <button className="px-8 py-3 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-xl font-semibold hover:from-gray-800 hover:to-gray-600 transition-all duration-300 transform hover:scale-105 cursor-pointer">
              Checkout Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
