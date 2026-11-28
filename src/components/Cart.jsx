    
import CartItem from "./CartItem";

function Cart({
  cart,
  onUpdateQuantity,
  onRemove,
  disabled,
}) {

  // Calculate total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart">

      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (

        cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onUpdateQuantity={onUpdateQuantity}
            onRemove={onRemove}
            disabled={disabled}
          />
        ))

      )}

      <div className="total">
        <h3>Order Total: ₹{total}</h3>
      </div>

    </section>
  );
}

export default Cart;
