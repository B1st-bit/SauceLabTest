class InventoryPage {
    get inventoryItems() { return $$('.inventory_item'); }
    get cartButton() { return $('.shopping_cart_link'); }

    async addToCart(productName) {
    const items = await this.inventoryItems;
    for (const item of items) {
        const nameElem = await item.$('.inventory_item_name');
        const nameText = await nameElem.getText();
        if (nameText === productName) {
            const addButton = await item.$('button');
            await addButton.click();
            break;
        }
    }
}

    async goToCart() {
        await this.cartButton.click();
    }
}

module.exports = new InventoryPage();