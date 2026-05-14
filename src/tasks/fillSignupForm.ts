import { SignupPage } from '../ui/signupPage';

export const fillSignupForm = async (name: string, email: string) => {
  await browser.$(SignupPage.nameInput).setValue(name);
  await browser.$(SignupPage.emailInput).setValue(email);
};