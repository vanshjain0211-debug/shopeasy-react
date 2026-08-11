function ProductCard({ product }) {

  const handleBuy = () => {
    alert(`You selected ${product.name}`);
  };

  return (
    <div className="product-card">

      <div className="product-category">
        {product.category}
      </div>

      <div className="product-image">
        {product.image}
      </div>

      <h3>
        {product.name}
      </h3>

      <p className="price">
        ${product.price}
      </p>

      <button
        className="buy-btn"
        onClick={handleBuy}
      >
        Buy Now
      </button>

    </div>
  );
}

export default ProductCard;