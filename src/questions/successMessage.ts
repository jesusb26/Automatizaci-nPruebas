import { SignupPage } from '../ui/signupPage';

export const getSuccessMessage = async (): Promise<string> => {
  const element = await browser.$(SignupPage.accountCreatedMessage);
  return await element.getText();
};

export const getErrorMessage = async (): Promise<string> => {
  const element = await browser.$(SignupPage.errorMessage);
  return await element.getText();
};