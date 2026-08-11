import ProductCard from "./ProductCard";
import products from "../Data/product";

function ProductList() {
  return (
    <section className="products-section" id="products">

      <h2>
        Featured Products
      </h2>

      <div className="products-container">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </section>
  );
}

export default ProductList;