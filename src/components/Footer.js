function Footer() {
  return (
    <footer style={footer}>
      <p>© {new Date().getFullYear()} LUXE. All Rights Reserved.</p>
    </footer>
  );
}

const footer = {
  padding: "40px",
  textAlign: "center",
  borderTop: "1px solid #222",
  marginTop: "80px",
  opacity: 0.6
};

export default Footer;
