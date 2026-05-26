import { Page } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) {}

    get loginLink() {
        return this.page.getByRole('link', { name: /login/i });
    }

    get emailField() {
        return this.page.getByLabel('Email');
    }

    get passwordField() {
        return this.page.getByLabel('Password');
    }

    get loginButton() {
        return this.page.getByRole('button', { name: /log in/i });
    }

    get logoutLink() {
        return this.page.getByRole('link', { name: /logout/i });
    }
}