class CheckoutPage {
    get firstNameInput() { return $('#first-name'); }
    get lastNameInput() { return $('#last-name'); }
    get postalCodeInput() { return $('#postal-code'); }
    get continueButton() { return $('#continue'); }
    get finishButton() { return $('#finish'); }
    get backHomeButton() { return $('#back-to-products'); }
    get successMessage() { return $('.complete-header'); }

    async fillCheckoutForm(firstName, lastName, postalCode) {
        await this.firstNameInput.setValue(firstName);
        await this.lastNameInput.setValue(lastName);
        await this.postalCodeInput.setValue(postalCode);
        await this.continueButton.click();
    }

    async finish() {
        await this.finishButton.click();
    }

    async backHome() {
        await this.backHomeButton.click();
    }
}

module.exports = new CheckoutPage();