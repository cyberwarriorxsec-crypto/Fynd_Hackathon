
function ProductCard({ product, onAdd, disabled }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <strong>₹{product.price}</strong>

      <button
        disabled={disabled}
        onClick={() => onAdd(product)}
      >
        Add {product.name}
      </button>
    </div>
  );
}

export default ProductCard;
