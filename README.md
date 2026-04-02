# Playwright Automation - Short Assignment

This project uses Playwright with Chromium to automate the required Sauce Demo scenarios.

## Implemented Scenarios

1. Successful purchase flow:
   - Login with `standard_user` / `secret_sauce`
   - Add one product to cart
   - Verify the product in cart
   - Complete checkout with valid customer data
   - Verify success message: `Thank you for your order!`
2. Negative scenario:
   - Invalid login attempt
   - Verify error message is displayed

## Project Structure

- `tests/sauce-demo.spec.ts`: Assignment test scenarios.
- `pages/`: Minimal Page Object Model classes (`LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`).

## Run Tests

```bash
npm test
```

## AI Usage (Mandatory Note)

AI assistance was used to speed up scaffolding and drafting test structure, while selectors, flow alignment, and assertions were validated against the assignment requirements and Sauce Demo behavior.
