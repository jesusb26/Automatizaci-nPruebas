import { SignupPage } from '../ui/signupPage';

export const navigateToSignup = async () => {
  await browser.url('https://automationexercise.com/');
  await browser.pause(2000);
  
  // Si ya está logueado, cerrar sesión primero
  const logoutLink = await browser.$('a[href="/logout"]');
  if (await logoutLink.isExisting()) {
    await logoutLink.click();
    await browser.pause(2000);
  }
  
  await browser.$(SignupPage.signupLink).click();
  await browser.pause(1000);
};