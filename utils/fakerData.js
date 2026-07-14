import { faker } from '@faker-js/faker';

/**
 * Random full name generate kore - Account Name field er jonno
 */
export function generateAccountName() {
  return faker.person.fullName();
}

/**
 * Random 10-digit account number generate kore
 */
export function generateAccountNumber() {
  return faker.finance.accountNumber(10);
}