import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <div className="app">

      <Navbar />

      <Hero />

      <ProductList />

      <section className="about" id="about">
        <h2>About ShopEasy</h2>

        <p>
          ShopEasy makes online shopping simple, fast and affordable.
          Explore our collection and find products you'll love.
        </p>
      </section>

      <Footer />

    </div>
  );
}

export default App;