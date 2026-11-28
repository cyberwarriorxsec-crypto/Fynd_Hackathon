
function OrderConfirmation({ order }) {
  if (!order) return null;

  return (
    <section className="confirmation" role="status">
      <h2>Order Confirmed!</h2>

      <p>Thank you, {order.customer}.</p>

      <p>Reference: {order.reference}</p>

      <p>Order Total: ₹{order.total}</p>

      <h3>Order Details</h3>

      {order.items.map((item) => (
        <p key={item.id}>
          {item.name} × {item.quantity}
          {" = ₹"}
          {item.price * item.quantity}
        </p>
      ))}
    </section>
  );
}

export default OrderConfirmation;
