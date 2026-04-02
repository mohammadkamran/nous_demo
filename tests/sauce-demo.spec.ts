import { expect, test } from '../fixture/fixture';

test.describe('Sauce Demo assignment scenarios', () => {
  
  test('TC_001, Successful purchase flow', async ({ inventoryPage, cartPage, checkoutPage, loginAsStandardUser }) => {
    void loginAsStandardUser;
    const selectedProduct = await inventoryPage.addAnyProductToCart();
    await inventoryPage.openCart();

    await cartPage.expectProductVisible(selectedProduct);
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInformation('Test', 'User', '560001');
    await checkoutPage.finishCheckout();

    await expect(checkoutPage.successMessage).toHaveText('Thank you for your order!');
  });

  test('TC_002, Invalid login shows proper error message', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('invalid_user', 'invalid_password');

    await expect(loginPage.errorMessage).toContainText(
      'Epic sadface: Username and password do not match any user in this service'
    );
  });
});
