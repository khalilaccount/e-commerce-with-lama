import { createContext } from "react";
import { useState, useContext } from "react";
import all_product from "../assets/Frontend_Assets/all_product";

export const ShopContext = createContext(null);

const ShopContextProvider = (props) => {
  // Debug: log the props passed to the provider
  console.log("ShopContextProvider props:", props);

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (itemId, size, quantity) => {
    // Find the product in all_product
    const product = all_product.find((p) => p.id === itemId);
    if (!product) return; // safety check

    setCartItems((prev) => {
      const existingItem = prev.find(
        (item) => item.id === itemId && item.size === size
      );

      if (existingItem) {
        return prev.map((item) =>
          item.id === itemId && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [
          ...prev,
          {
            id: itemId,
            size,
            quantity,
            image: product.image, // ✅ include image
            name: product.name, // optional: include name
            price: product.price, // optional: include price
          },
        ];
      }
    });
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const removeItem = (id, size) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.size === size))
    );
  };

  // Debug: log the cart items whenever they change
  console.log("Current cartItems state:", cartItems);

  return (
    <ShopContext.Provider
      value={{
        all_product,
        cartItems,
        addToCart,
        getCartCount,
        setCartItems,
        removeItem,
      }}
    >
      {props.children ? props.children : <p>No children passed!</p>}
    </ShopContext.Provider>
  );
};

export const useCart = () => useContext(ShopContext); // ✅ Hook for components
export default ShopContextProvider;
