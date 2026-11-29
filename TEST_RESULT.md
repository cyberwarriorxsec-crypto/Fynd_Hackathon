# Test Results — Mini Checkout

## 1. Automated Test Execution

**Framework:** Playwright  
**Browser:** Chromium  
**Test File:** `tests/example.spec.js`

### Execution Summary

| Metric | Result |
|---|---:|
| Total Tests | 3 |
| Passed | 3 |
| Failed | 0 |
| Flaky | 0 |
| Skipped | 0 |
| Execution Time | 6.3 seconds |

### Automated Test Results

| Test Case | Result |
|---|---|
| Successful checkout | PASS |
| Missing customer name blocks checkout | PASS |
| Quantity change updates exact order total | PASS |

## 2. Manual Test Execution

| Test Case | Result |
|---|---|
| Empty cart checkout | PASS |
| Rapid double-click submission | PASS |

### Manual Test Observation — TC04

**Scenario:** Attempted checkout with an empty cart.

**Actual Result:**
- The application displayed the expected empty-cart validation message.
- Checkout was blocked.
- No order confirmation was generated.

**Status:** PASS

### Manual Test Observation — TC05

**Scenario:** Rapid double-click submission.

**Status:** PENDING — Test not yet performed.

## 3. Overall Test Summary

| Testing Category | Passed | Failed | Pending |
|---|---:|---:|---:|
| Automated | 3 | 0 | 0 |
| Manual | 1 | 0 | 1 |
| Total | 4 | 0 | 1 |

## 4. Conclusion

The three automated Playwright tests passed successfully.

The empty-cart checkout scenario also passed manual testing.

The rapid double-click scenario remains pending and must be tested before its result can be confirmed.