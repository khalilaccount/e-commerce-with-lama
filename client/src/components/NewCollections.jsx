import React from "react";
import new_collections from "../assets/Frontend_Assets/new_collections"; // make sure this is a JS file exporting an array
import Item from "./Item";

const NewCollections = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 mt-5">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        New Collections
      </h1>
      <hr className="h-0.5 bg-gray-900 border-0" />
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-6">
        {new_collections.map((item, index) => (
          <Item
            key={index}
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

export default NewCollections;
