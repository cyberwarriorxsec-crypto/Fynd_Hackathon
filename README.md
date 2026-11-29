# Mini Checkout and Browser Test Suite

## Project Overview

Mini Checkout is a React-based shopping checkout application developed for the FyndHacks challenge.

The application allows customers to browse products, add products to a shopping cart, modify quantities, remove products, and complete checkout with customer name validation.

The project also includes automated browser testing using Playwright to verify important checkout workflows.

## Features

- Display available products.
- Add products to the shopping cart.
- Increase and decrease product quantities.
- Remove products from the cart.
- Calculate the total order amount.
- Validate customer name.
- Prevent checkout with an empty cart.
- Prevent duplicate order submissions.
- Display order confirmation with a unique order reference.
- Prevent cart modifications after successful checkout.

## Technology Stack

- React
- JavaScript
- HTML5
- CSS3
- Vite
- Playwright
- Chromium

## Project Structure

```text
mini-checkout/
├── evidence/
├── public/
├── src/
|   ├── assest/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   ├── Cart.jsx
│   │   ├── CartItem.jsx
│   │   ├── CheckoutForm.jsx
│   │   └── OrderConfirmation.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── tests/
│   └── example.spec.js
├── playwright.config.js
├── package.json
├── package-lock.json
├── README.md
├── TEST-PLAN.md
├── TEST-RESULTS.md
└── DEFECT-REPORT.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- A modern web browser

### Step 1: Install dependencies

```bash
npm install
```

### Step 2: Install Playwright Chromium

```bash
npx playwright install chromium
```

### Step 3: Start the application

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Step 4: Run automated tests

```bash
npx playwright test
```

### Step 5: Run tests with browser visible

```bash
npx playwright test --headed
```

### Step 6: View the HTML test report

```bash
npx playwright show-report
```

## Automated Test Coverage

The current automated test suite includes:

1. Successful checkout.
2. Missing customer name validation.
3. Quantity change updates the exact order total.

## Test Results

Latest recorded automated execution:

- Total tests: 3
- Passed: 3
- Failed: 0
- Execution time: 6.3 seconds

The empty-cart checkout scenario was also manually tested and passed.

See `TEST-PLAN.md` and `TEST-RESULTS.md` for details.

## Assumptions

- Product information is synthetic and defined locally.
- The application is a frontend demonstration.
- Prices are represented in Indian Rupees (INR).
- No real payment processing is implemented.

## Known Limitations

- No backend or database integration.
- Orders are stored only in frontend application state.
- Order information is not persistent after refreshing the page.
- No real payment gateway integration.
- No authentication or user account functionality.

## Scope

This project focuses on checkout functionality, frontend validation, user interaction, and browser-based testing.

It is not intended to be a production-ready e-commerce platform.