# Mini Checkout and Browser Test Suite

## 1. Project Overview

Mini Checkout is a React-based shopping checkout application developed for the FyndHacks SDET Intern challenge.

The application allows customers to:
- Browse two synthetic products.
- Add and remove products from the cart.
- Increase and decrease product quantities.
- View automatically calculated line totals and order totals.
- Enter customer information.
- Receive an order confirmation with a unique reference.

The project also includes automated browser testing using Playwright.

## 2. Technology Stack

- React.js
- JavaScript
- Vite
- CSS3
- Playwright
- Node.js
- npm

## 3. Project Structure

```text
mini-checkout/
├── .github/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── tests/
│   └── example.spec.js
├── evidence/
├── README.md
├── TEST-PLAN.md
├── TEST-RESULTS.md
├── DEFECT-REPORT.md
├── package.json
├── package-lock.json
├── playwright.config.js
└── vite.config.js
```

## 4. Installation

Prerequisites:
- Node.js
- npm
- Git (optional)

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd mini-checkout
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install chromium
```

## 5. Run the Application

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:5173

## 6. Run Automated Tests

Execute all Playwright tests:

```bash
npx playwright test
```

Run tests with a visible browser:

```bash
npx playwright test --headed
```

View the HTML report:

```bash
npx playwright show-report
```

## 7. Automated Test Scenarios

| Test | Description |
|---|---|
| TC01 | Successful checkout |
| TC02 | Missing customer name blocks checkout |
| TC03 | Quantity change updates exact order total |

## 8. Test Execution Results

Initial automated execution:

- Total tests: 3
- Passed: 3
- Failed: 0
- Execution time: 9.8 seconds

## 9. Assumptions and Limitations

- Two synthetic products with fixed prices are used.
- No backend or database is implemented.
- No real payment processing is provided.
- Order information is maintained in frontend application state.
- Orders do not persist after a page refresh.
- Automated browser testing currently targets Chromium.
- No production security audit has been performed.

## 10. Test Evidence

Screenshots and the Playwright HTML report should be included with the submission evidence.

Manual test outcomes and any discovered defects should be documented in the accompanying testing reports.

## 11. Author

Developed as an SDET Intern hackathon submission for FyndHacks.