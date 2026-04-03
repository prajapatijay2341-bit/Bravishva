import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ id, title, image, price }) {
  return (
    <div className="product-card">
      <img src={image} alt={title} />

      <h3>{title}</h3>
      <p className="price">{price}</p>

      <Link to={`/product/${id}`} className="view-btn">
        View Product
      </Link>
    </div>
  );
}

export default ProductCard;
