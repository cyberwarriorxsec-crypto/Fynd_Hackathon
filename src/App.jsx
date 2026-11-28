
import { useState, useRef } from "react";

import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CheckoutForm from "./components/CheckoutForm";
import OrderConfirmation from "./components/OrderConfirmation";

const products = [
  {
    id: 1,
    name: "Keyboard",
    price: 1000,
    description: "Mechanical USB Keyboard",
  },
  {
    id: 2,
    name: "Mouse",
    price: 500,
    description: "Wireless Optical Mouse",
  },
];

function App() {
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  const submissionLock = useRef(false);

  // Calculate cart total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const addToCart = (product) => {
    if (order) return;

    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, change) => {
    if (order) return;

    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeProduct = (id) => {
    if (order) return;

    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  const placeOrder = (e) => {
    e.preventDefault();

    if (submissionLock.current) return;

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!customerName.trim()) {
      setError("Customer name is required.");
      return;
    }

    submissionLock.current = true;

    const newOrder = {
      reference: `ORD-${Date.now()}`,
      customer: customerName.trim(),
      items: [...cart],
      total: total,
    };

    setOrder(newOrder);
    setError("");
  };

  return (
    <div className="container">
      <Header />

      <main className="checkout-layout">
        <ProductList
          products={products}
          onAdd={addToCart}
          disabled={!!order}
        />

        <Cart
          cart={cart}
          onUpdateQuantity={updateQuantity}
          onRemove={removeProduct}
          disabled={!!order}
        />
      </main>

      {/* Checkout Form */}
      <CheckoutForm
        customerName={customerName}
        setCustomerName={(value) => {
          setCustomerName(value);
          setError("");
        }}
        error={error}
        onSubmit={placeOrder}
        disabled={!!order}
      />

      {/* Order Confirmation */}
      <OrderConfirmation order={order} />
    </div>
  );
}

export default App;
