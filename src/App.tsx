import { useState,useEffect } from 'react'
import './App.css'

const ProductCard=({image,title})=>{
  return (
  <div className='productCard'>
    <img src={image} alt={title} />
    <span>{title}</span>
  </div>
  );
}

function App() {
  const [products, setProducts] = useState([])

  const fetchData= async()=>{
    const data= await fetch("https://dummyjson.com/products");
    const json= await data.json();
    setProducts(json.products);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return !products.length? (<h1>No Products Found</h1>):(
    <div className='App'>
    <h1>Pagination</h1>
        {products.map(p=> (
             <ProductCard
          key={p.id}
          image={p.thumbnail}
          title={p.title}
        />
           ))}
    </div>
  )
}

export default App
