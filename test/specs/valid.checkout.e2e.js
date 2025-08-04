const LoginPage = require('../pageobjects/login.page');
const InventoryPage = require('../pageobjects/inventory.page');
const CartPage = require('../pageobjects/cart.page');
const CheckoutPage = require('../pageobjects/checkout.page');

describe('Valid Checkout Flow', () => {
    it('should log in, add product, and complete checkout', async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');

        await InventoryPage.addToCart('Sauce Labs Backpack');
        await InventoryPage.goToCart();

        await CartPage.checkout();

        await CheckoutPage.fillCheckoutForm('John', 'Doe', '12345');
        await CheckoutPage.finish();

        await expect(await CheckoutPage.successMessage).toHaveText('Thank you for your order!');
        await CheckoutPage.backHome();
    });
});