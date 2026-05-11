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


const PAGE_SIZE = 19;

function App() {
  const [products, setProducts] = useState([]);
  const [currentPage, setcurrentPage] = useState(0);

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/products?limit=500");
    const json = await data.json();
    setProducts(json.products);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalProducts = products.length;
  const noOfPages = Math.ceil(totalProducts / PAGE_SIZE);
  const start=currentPage*PAGE_SIZE;
  const end= start+PAGE_SIZE;

  const handlePageChange=(n)=>{
    setcurrentPage(n);
  };

  return !products.length ? (
    <h1>No Products Found</h1>
  ) : (
    <div className="App">
      <h1 className="flex justify-center gap-4 flex-wrap mt-10">Pagination</h1>
      <div className="flex justify-center gap-4 flex-wrap mt-10">
        {products.slice(start, end).map((p) => (
          <ProductCard key={p.id} image={p.thumbnail} title={p.title} />
        ))}
      </div>
      <div className="flex justify-center gap-2 flex-wrap mt-10">
        {[...Array(10).keys()].map((num) => (
          <div
            key={num} onClick={()=>handlePageChange(num)}
            className="w-16 h-16 bg-white shadow-md rounded-lg flex items-center justify-center text-xl font-bold cursor-pointer"
          >
            {num}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
