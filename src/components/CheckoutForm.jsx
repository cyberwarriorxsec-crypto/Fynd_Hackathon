
function CheckoutForm({
  customerName,
  setCustomerName,
  error,
  onSubmit,
  disabled,
}) {
  return (
    <section className="checkout-form">
      <h2>Customer Information</h2>

      <form onSubmit={onSubmit}>
        <label htmlFor="customerName">
          Customer Name
        </label>

        <input
          id="customerName"
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Enter your name"
          disabled={disabled}
        />

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" disabled={disabled}>
          {disabled ? "Order Placed" : "Place Order"}
        </button>
      </form>
    </section>
  );
}

export default CheckoutForm;
