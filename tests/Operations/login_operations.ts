import { LoginPage } from '../Implementation-Web/login_page';

export class LoginOperations {
    constructor(private loginPage: LoginPage) {}

    async openLogin() {
        await this.loginPage.loginLink.click();
    }

    async loginUser() {
        await this.loginPage.emailField.fill('demouser@microsoft.com');
        await this.loginPage.passwordField.fill('Pass@word1');
        await this.loginPage.loginButton.click();
    }
}