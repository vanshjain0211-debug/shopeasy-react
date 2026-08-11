function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        ShopEasy
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="login-btn">
        Login
      </button>

    </nav>
  );
}

export default Navbar;