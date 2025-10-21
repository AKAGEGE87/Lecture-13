import { useState } from "react";

import "./App.css";
import Header from "./components/header/Header";
import ProductCard from "./components/productCard/ProductCard";
import ProductList from "./components/productList/ProductList";
import Footer from "./components/footer/Footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="conteiner">
      <Header />
      <ProductList />
      <Footer />
    </div>
  );
}

export default App;
