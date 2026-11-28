
import { test, expect } from '@playwright/test';

// TEST 1: Successful checkout
test('Successful checkout', async ({ page }) => {

  await page.goto('/');

  await page.getByRole('button', {
    name: 'Add Keyboard'
  }).click();

  await page.getByLabel('Customer Name')
    .fill('Test User');

  await page.getByRole('button', {
    name: 'Place Order'
  }).click();

  await expect(
    page.getByRole('heading', {
      name: 'Order Confirmed!'
    })
  ).toBeVisible();

  await expect(
    page.getByText(/^Reference: ORD-\d+$/)
  ).toBeVisible();

});


// TEST 2: Missing customer name
test('Missing customer name blocks checkout', async ({ page }) => {

  await page.goto('/');

  await page.getByRole('button', {
    name: 'Add Keyboard'
  }).click();

  await page.getByRole('button', {
    name: 'Place Order'
  }).click();

  await expect(
    page.getByRole('alert')
  ).toHaveText('Customer name is required.');

  await expect(
    page.getByRole('heading', {
      name: 'Order Confirmed!'
    })
  ).toHaveCount(0);

});


// TEST 3: Quantity calculation
test('Quantity change updates exact order total', async ({ page }) => {

  await page.goto('/');

  await page.getByRole('button', {
    name: 'Add Keyboard'
  }).click();

  await page.getByRole('button', {
    name: 'Increase Keyboard quantity'
  }).click();

  await expect(
    page.getByText('₹1000 × 2')
  ).toBeVisible();

  await expect(
    page.getByRole('heading', {
      name: 'Order Total: ₹2000'
    })
  ).toBeVisible();

});
