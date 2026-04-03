import "../styles/ProductDetail.css";

import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div style={{ padding: "120px 40px", color: "#fff" }}>
        <h2>Product not found</h2>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <img src={product.image} alt={product.title} />

      <div className="details">
        <h1>{product.title}</h1>
        <p className="price">{product.price}</p>
        <p className="desc">{product.description}</p>

        <button
          className="view-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
        <a href={product.link} target="_blank" rel="noreferrer">
  <button className="view-btn">Buy Now</button>
</a>
      </div>
    </div>
  );
}

export default ProductDetail;