import { useState, useEffect } from "react";
import "./App.css";

const ProductCard = ({ image, title }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 hover:scale-105 transition w-40 border text-center">
      <img src={image} alt={title} className="h-24 w-full object-contain" />
      <span className="block mt-2 text-sm font-semibold">{title}</span>
    </div>
  );
};

function App() {
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/products?limit=500");
    const json = await data.json();
    setProducts(json.products);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return !products.length ? (
    <h1>No Products Found</h1>
  ) : (
    <div className="App">
      <h1>Pagination</h1>
      <div className="flex justify-center gap-4 flex-wrap mt-10">
        {products.map((p) => (
          <ProductCard key={p.id} image={p.thumbnail} title={p.title} />
        ))}
      </div>
    </div>
  );
}

export default App;
