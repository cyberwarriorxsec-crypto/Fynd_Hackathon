
import ProductCard from "./ProductCard";

function ProductList({ products, onAdd, disabled }) {
  return (
    <section className="products">
      <h2>Available Products</h2>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={onAdd}
          disabled={disabled}
        />
      ))}
    </section>
  );
}

export default ProductList;
