import { Link } from "react-router-dom";
import products, { getProducts } from "../data/Products";
import ProductCard from "../componants/ProductCard";


export default function Home() {
  const products = getProducts();
  return (
    <div className="page">
      <div className="home-hero"> 
        <h1 className="home-title">Welcome to ShopHub</h1>
        <h2 className="home-subtitle">Your one-stop shop for all your needs</h2>
      </div>
      <div className="container">
        <h2 className="home-title">Our Products</h2>
        <div className="product-grid"> 
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </div>
    </div>
  );
}