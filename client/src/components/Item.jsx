import { Link } from "react-router-dom";

const Item = (props) => {
  return (
    <Link to={`/product/${props.id}`} className="block">
      <div className="product-item bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
        <img
          src={props.image}
          alt={props.name}
          className="w-full h-64 object-cover"
        />
        <div className="p-4">
          <h3 className="font-semibold">{props.name}</h3>
          <div className="flex gap-2 mt-2">
            <span className="text-red-600 font-bold">${props.new_price}</span>
            {props.old_price && (
              <span className="text-gray-500 line-through">
                ${props.old_price}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Item;
