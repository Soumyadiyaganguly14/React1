const ProductCard = ({ name, price, inStock, image }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl hover:scale-105 transform transition duration-300">
      {/* Content */}
      <div className="p-5 flex flex-col items-center text-center">
        <h2 className="text-xl font-semibold text-gray-800">{name}</h2>
        <p className="text-lg font-bold text-blue-600 mt-2">₹{price}</p>
        <span
          className={`mt-3 text-sm font-medium px-3 py-1 rounded-full ${
            inStock
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {inStock ? "In Stock" : "Out of Stock"}
        </span>
        <button className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
