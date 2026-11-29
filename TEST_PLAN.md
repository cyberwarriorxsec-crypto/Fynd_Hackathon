# Test Plan — Mini Checkout

## 1. Objective

The objective of this test plan is to verify the functionality, validation, and reliability of the Mini Checkout application.

Testing includes automated browser testing using Playwright and manual testing of important checkout scenarios.

## 2. Testing Environment

| Component | Details |
|---|---|
| Operating System | Windows |
| Browser | Chromium |
| Testing Framework | Playwright |
| Frontend | React |
| Development Server | Vite |
| Test File | tests/example.spec.js |

## 3. Test Scenarios

### TC01 — Successful Checkout

**Objective:** Verify that a customer can successfully place an order.

Steps:
1. Open the application.
2. Add a product to the cart.
3. Enter a valid customer name.
4. Click Place Order.

Expected Result:
- Order should be created.
- Confirmation message should appear.
- Unique order reference should be displayed.
- Correct order total should be shown.

Testing Type: Automated

### TC02 — Missing Customer Name

**Objective:** Verify customer name validation.

Steps:
1. Add a product to the cart.
2. Leave the customer name field empty.
3. Click Place Order.

Expected Result:
- Checkout should be blocked.
- Customer name validation message should appear.
- Order confirmation should not appear.

Testing Type: Automated

### TC03 — Quantity Change and Total Calculation

**Objective:** Verify that changing product quantity updates the order total correctly.

Steps:
1. Add a product to the cart.
2. Increase its quantity.
3. Complete checkout.

Expected Result:
- Product quantity should update.
- Total amount should be calculated correctly.
- Confirmation should show the correct order total.

Testing Type: Automated

### TC04 — Empty Cart Checkout

**Objective:** Verify that checkout is blocked when the cart is empty.

Steps:
1. Open the application.
2. Keep the shopping cart empty.
3. Enter a customer name.
4. Click Place Order.

Expected Result:
- Error message should display: "Your cart is empty."
- No order confirmation should appear.
- No order reference should be generated.

Testing Type: Manual

### TC05 — Rapid Double-Click Submission

**Objective:** Verify protection against duplicate checkout submissions.

Steps:
1. Add a product to the cart.
2. Enter a valid customer name.
3. Rapidly click Place Order twice.
4. Observe the order confirmation.

Expected Result:
- Only one order should be created.
- Only one order reference should appear.
- Duplicate submission should be prevented.

Testing Type: Manual

## 4. Test Completion Criteria

- All automated tests should pass.
- Checkout validation should work correctly.
- Cart calculations should be accurate.
- Manual test outcomes should be recorded.
- Any confirmed defects should be documented. 