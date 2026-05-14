import { SignupPage } from '../ui/signupPage';

export const submitAccountForm = async () => {
  // Esperar a que el botón esté visible
  const createButton = await browser.$(SignupPage.createAccountButton);
  await createButton.waitForDisplayed({ timeout: 10000 });
  
  await createButton.click();
  console.log('🖱️ Clic en Create Account');
  
  await browser.pause(3000);
};