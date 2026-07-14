import { expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class BeneficiaryAccountPage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Login system e - phone/password default value use kore
   */
  async login(phone = '01533409644', password = '01533409644') {
    const { page } = this;
    await page.goto('https://alamin.trialfirewoodlpg.com/login');
    await page.getByTestId('email-phone').fill(phone);
    await page.getByTestId('next').click();
    await page.getByTestId('password').fill(password);
    await page.getByTestId('login').click();
  }

  /**
   * Sidebar theke Beneficiary Accounts page e navigate kore
   */
  async goto() {
    const { page } = this;
    await page.getByTestId('sidebar-menu-system-administration').click();
    await page.getByTestId('sidebar-submenu-managements').click();
    await page.getByRole('link', { name: 'Beneficiary Accounts' }).click();
  }

  /**
   * "Add" button click kore new beneficiary account form open kore
   */
  async openAddForm() {
    await this.page.getByTestId('table-add').click();
  }

  /**
   * "Select User" dropdown theke randomly ekta user select kore
   * Returns: selected user-er text
   */
  async selectRandomUser() {
    const { page } = this;
    await page.getByText('Select User').click();
    await page.waitForTimeout(500);

    const userListbox = page.getByRole('listbox');
    await userListbox.waitFor({ state: 'visible' });

    const userOptionLocator = userListbox.locator('*').filter({ hasText: /\(\d+\)/ });
    const userTexts = await userOptionLocator.allTextContents();
    const filteredUsers = [...new Set(userTexts.map((t) => t.trim()).filter(Boolean))];
    const randomUser = faker.helpers.arrayElement(filteredUsers);

    await userListbox.getByText(randomUser, { exact: true }).click();
    return randomUser;
  }

  /**
   * Account Type "Bank" select kore, tarpor listbox theke randomly ekta bank select kore
   * (Fix: page-e background table-eo bank name text ache, tai listbox-e scope kora hoyeche)
   * Returns: selected bank-er naam
   */
  async selectBankAccountType() {
    const { page } = this;
    await page.getByText('Select Account Type').click();
    await page.locator('label').filter({ hasText: /^Bank$/ }).click();

    await page.getByText('Select Bank Name').click();
    await page.waitForTimeout(500);

    const bankListbox = page.getByRole('listbox');
    await bankListbox.waitFor({ state: 'visible' });

    // Bank option gula "text-truncate" class e thake (debug e confirm kora hoyeche)
    const bankOptionLocator = bankListbox.locator('p.text-truncate');
    const bankTexts = await bankOptionLocator.allTextContents();
    const filteredBanks = [...new Set(bankTexts.map((t) => t.trim()).filter(Boolean))];
    const randomBank = faker.helpers.arrayElement(filteredBanks);

    await bankListbox.getByText(randomBank, { exact: true }).click();
    await page.waitForTimeout(500); // form state update howar wait

    return randomBank;
  }

  /**
   * Account Name ar Account Number field fill kore
   */
  async fillAccountDetails(accountName, accountNumber) {
    const { page } = this;
    await page.getByTestId('account-name').click();
    await page.getByTestId('account-name').fill(accountName);

    await page.getByTestId('account-number').click();
    await page.getByTestId('account-number').fill(accountNumber);
  }

  /**
   * Form Save kore
   */
  async save() {
    await this.page.locator('button').filter({ hasText: 'Save' }).click();
  }

  /**
   * Save howar por success/duplicate message check kore
   */
  async expectSaveResult() {
    const { page } = this;
    await expect(
      page.getByText(/Successfully Saved|The account number has already been taken\./)
    ).toBeVisible({ timeout: 10000 });
  }
}