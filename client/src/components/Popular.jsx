import React from "react";
import Item from "./Item";
import data_product from "../assets/Frontend_Assets/data";

const Popular = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 mt-5">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Popular In Men
      </h1>
      <hr className="h-0.5 bg-red-400 border-0" />
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-6">
        {data_product.map((item, i) => (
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
  );
};

export default Popular;
