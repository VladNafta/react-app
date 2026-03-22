import { useState } from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 1200,
    description: "High-performance laptop for work and play.",
    image: "/laptop.jpg",
  },
  {
    id: 2,
    name: "Smartphone",
    price: 800,
    description: "Latest model with cutting-edge features.",
    image: "/smartphone.webp",
  },
  {
    id: 3,
    name: "Headphones",
    price: 150,
    description: "Noise-cancelling headphones for immersive sound.",
    image: "/headphone.jpg",
  },
];

function App() {
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handleProductClick = (id) => {
    setSelectedProductId(id);
  };

  return (
    <main>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isSelected={product.id === selectedProductId}
          onClick={() => handleProductClick(product.id)}
        />
      ))}
    </main>
  );
}

export default App;
