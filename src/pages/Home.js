import { BRAND } from "../config/brand";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <div style={content}>
        <h1 style={title}>{BRAND.name}</h1>

        <p style={tagline}>
          {BRAND.tagline}
        </p>

        <button style={btn} onClick={() => navigate("/cart")}>
          Shop Now
        </button>
      </div>
    </div>
  );
}

const container = {
  minHeight: "100vh",
  background: "#000",
  display: "flex",
  alignItems: "center",
  padding: "0 80px",
};

const content = {
  maxWidth: "600px",
  color: "#fff",
};

const title = {
  fontSize: "72px",
  letterSpacing: "4px",
};

const tagline = {
  opacity: 0.7,
  marginTop: "20px",
  fontSize: "18px",
};

const btn = {
  marginTop: "40px",
  padding: "18px 50px",
  background: "#fff",
  color: "#000",
  border: "none",
  fontSize: "15px",
  letterSpacing: "2px",
  cursor: "pointer",
};

export default Home;
  