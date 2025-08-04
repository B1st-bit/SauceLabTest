class CartPage {
    get checkoutButton() { return $('#checkout'); }

    async checkout() {
        await this.checkoutButton.click();
    }
}

module.exports = new CartPage();
