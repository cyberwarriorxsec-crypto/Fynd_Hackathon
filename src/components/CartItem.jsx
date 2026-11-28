
function CartItem({ item, onUpdateQuantity, onRemove, disabled }) {
  return (
    <div className="cart-item">

      <div>
        <h3>{item.name}</h3>

        <p>
          ₹{item.price} × {item.quantity}
        </p>

        <strong>
          ₹{item.price * item.quantity}
        </strong>
      </div>

      <div className="quantity-controls">

        <button
          type="button"
          disabled={disabled}
          aria-label={`Decrease ${item.name} quantity`}
          onClick={() => onUpdateQuantity(item.id, -1)}
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          type="button"
          disabled={disabled}
          aria-label={`Increase ${item.name} quantity`}
          onClick={() => onUpdateQuantity(item.id, 1)}
        >
          +
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => onRemove(item.id)}
        >
          Remove
        </button>

      </div>

    </div>
  );
}

export default CartItem;
