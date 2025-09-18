import ProductCard from "./ProductCard";

const App = () => {
  const products = [
    {
      name: "Wireless Headphones",
      price: 99.99,
      inStock: true,
    },
    {
      name: "Smartphone",
      price: 599.0,
      inStock: false,
    },
    {
      name: "Gaming Mouse",
      price: 49.5,
      inStock: true,
    },
    {
      name: "Mechanical Keyboard",
      price: 129.0,
      inStock: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center py-10 px-5">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-10">
        Product Catalog
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full max-w-7xl">
        {products.map((p, index) => (
          <ProductCard
            key={index}
            name={p.name}
            price={p.price}
            inStock={p.inStock}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
