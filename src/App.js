import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import ProductCard from "./components/ProductCard";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Orders from "./pages/Orders";

// IMAGES
import jacket from "./assets/jacket.jpg";
import bag from "./assets/bag.jpg";
import watch from "./assets/watch.jpg";

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        {/* ================= HOME PAGE ================= */}
        <Route
          path="/"
          element={
            <>
              <header className="hero">
                <h1>Bravishva</h1>
                <p>Timeless Luxury Fashion Crafted for You</p>
              </header>

              <section className="collection">
                <h2>Featured Collection</h2>

                <div className="products">
                  <ProductCard
                    id="luxury-jacket"
                    title="Luxury Jacket"
                    image={jacket}
                    price={12999}
                  />

                  <ProductCard
                    id="designer-bag"
                    title="Designer Bag"
                    image={bag}
                    price={18499}
                  />

                  <ProductCard
                    id="premium-watch"
                    title="Premium Watch"
                    image={watch}
                    price={24999}
                  />
                </div>
              </section>
            </>
          }
        />

        {/* ================= PRODUCT ================= */}
       <Route path="/product/:id" element={<ProductDetail />} />

        {/* ================= CART ================= */}
        <Route path="/cart" element={<Cart />} />

        {/* ================= CHECKOUT ================= */}
        <Route path="/checkout" element={<Checkout />} />

        {/* ================= SUCCESS ================= */}
        <Route path="/success" element={<Success />} />

        {/* ================= ORDERS ================= */}
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </div>
  );
}

export default App;
