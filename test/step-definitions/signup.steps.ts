import { Given, When, Then } from '@cucumber/cucumber';
import { navigateToSignup } from '../../src/tasks/navigateToSignup';
import { fillSignupForm } from '../../src/tasks/fillSignupForm';
import { submitSignupForm } from '../../src/tasks/submitForm';
import { submitAccountForm } from '../../src/tasks/submitAccountForm';
import { getSuccessMessage, getErrorMessage } from '../../src/questions/successMessage';
import { browser, expect } from '@wdio/globals';
import { EmailHelper } from '../../src/helpers/emailHelper';
import { logout } from '../../src/tasks/logout';
import { fillAccountForm } from '../../src/tasks/fillAccountForm';

Given('the user navigates to the signup page', async () => {
  await navigateToSignup();
});

When('the user fills the signup form with name {string} and email {string}', async (name: string, emailTemplate: string) => {
  let email: string;
  if (emailTemplate.includes('<random>')) {
    email = EmailHelper.generateRandomEmail();
  } else {
    email = emailTemplate;
  }
  await fillSignupForm(name, email);
  console.log(`📧 Email used: ${email}`);
});

When('the user fills the signup form with name {string} and a random email', async (name: string) => {
  await fillSignupForm(name, EmailHelper.generateRandomEmail());
});

When('the user fills the signup form with name {string} and an existing email', async (name: string) => {
  await fillSignupForm(name, EmailHelper.getExistingEmail());
});

When('submits the form', async () => {
  await submitSignupForm();
});

When('fills the account information', async () => {
  await fillAccountForm();
});

When('creates the account', async () => {
  await submitAccountForm();
});

Then('the user should see the message {string}', async (expectedMessage: string) => {
  const actualMessage = await getSuccessMessage();
  expect(actualMessage.toUpperCase()).toContain(expectedMessage.toUpperCase());
});

Then('the user should see an error message {string}', async (expectedMessage: string) => {
  const actualMessage = await getErrorMessage();
  expect(actualMessage).toContain(expectedMessage);
});

Then('the user logs out', async () => {
  await logout();
});

Then('the user should see a required field error message', async () => {
  const currentUrl = await browser.getUrl();
  expect(currentUrl).toContain('/login');
  
  const nameField = await browser.$('input[data-qa="signup-name"]');
  const isRequired = await nameField.getAttribute('required');
  expect(isRequired).toBe('true');
});

Then('the user should see an invalid email format error message', async () => {
  const currentUrl = await browser.getUrl();
  expect(currentUrl).toContain('/login');
  
  const emailField = await browser.$('input[data-qa="signup-email"]');
  const fieldType = await emailField.getAttribute('type');
  expect(fieldType).toBe('email');
  
  const enteredValue = await emailField.getValue();
  expect(enteredValue).toBe('invalid_email');
});