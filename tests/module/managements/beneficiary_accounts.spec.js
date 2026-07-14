import { test } from '@playwright/test';
import { generateAccountName, generateAccountNumber } from '../../../utils/fakerData';
import { BeneficiaryAccountPage } from '../../../pages/module/managements/beneficiary';

// beforeAll e ekTa shared page use korle test gula sequentially (serial) run howa lagbe,
// tai eita mandatory
test.describe.configure({ mode: 'serial' });

test.describe('Beneficiary Accounts', () => {
  let page;
  let beneficiaryPage;

  // Shudhu ekBar - shob test case shuru howar age - login + navigation hobe
  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    beneficiaryPage = new BeneficiaryAccountPage(page);
    await beneficiaryPage.login();
    await beneficiaryPage.goto();
  });

  // Shob test shesh howar por page close kore dei
  test.afterAll(async () => {
    await page.close();
  });

  test('should create a Bank beneficiary account with random user and data', async () => {
    const accountName = generateAccountName();
    const accountNumber = generateAccountNumber();

    await beneficiaryPage.openAddForm();

    const selectedUser = await beneficiaryPage.selectRandomUser();
    console.log('Selected User:', selectedUser);

    const selectedBank = await beneficiaryPage.selectBankAccountType();
    console.log('Selected Bank:', selectedBank);
    await beneficiaryPage.fillAccountDetails(accountName, accountNumber);
    await beneficiaryPage.save();
    await beneficiaryPage.expectSaveResult();

    console.log('Generated Account Name:', accountName);
    console.log('Generated Account Number:', accountNumber);
  });






  

});