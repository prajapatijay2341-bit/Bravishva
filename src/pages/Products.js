import products from "../data/products";
import { Link } from "react-router-dom";

function Products() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Brashiva Collection</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px"
      }}>
        {products.map((item) => (
          <div key={item.id}>
            <img src={item.image} width="100%" />
            <h3>{item.title}</h3>
            <p>{item.price}</p>

            <Link to={`/product/${item.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;