import React, { useContext, useState } from "react";
import { ShopContext } from "../content/ShopContent";
import Item from "../components/Item";

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);

  const [maxPrice, setMaxPrice] = useState(Infinity); // default: no limit
  const [selectedSize, setSelectedSize] = useState("all"); // default: all sizes

  // filtering logic
  const filteredProducts = all_product
    .filter((item) => item.category === props.category)
    .filter((item) => item.new_price <= maxPrice)
    .filter((item) =>
      selectedSize === "all" ? true : item.size === selectedSize
    );

  return (
    <div>
      <div className="shop-category mt-16">
        <img src={props.banner} alt="" />
      </div>

      {/* 🔹 FILTER SECTION */}
      <div className="filter flex items-center gap-6 my-6 px-4 justify-center">
        {/* Price filter */}
        <div>
          <label className="font-medium">Max Price: </label>
          <input
            type="number"
            value={maxPrice === Infinity ? "" : maxPrice}
            placeholder="Enter price"
            onChange={(e) =>
              setMaxPrice(e.target.value ? Number(e.target.value) : Infinity)
            }
            className="border rounded px-2 py-1"
          />
        </div>

        {/* Size filter */}
        <div>
          <label className="font-medium">Size: </label>
          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className="border rounded px-2 py-1"
          >
            <option value="all">All</option>
            <option value="S">Small (S)</option>
            <option value="M">Medium (M)</option>
            <option value="L">Large (L)</option>
            <option value="XL">Extra Large (XL)</option>
          </select>
        </div>
      </div>

      {/* 🔹 PRODUCTS GRID */}
      <div className="max-w-7xl mx-auto">
        <div className="shopCategory-products grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-6">
          {filteredProducts.map((item, i) => (
            <Item
              key={i}
              id={item.id}
              image={item.image}
              name={item.name}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopCategory;
