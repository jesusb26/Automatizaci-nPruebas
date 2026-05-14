import { SignupPage } from '../ui/signupPage';

export const fillAccountForm = async () => {
  // Esperar a que cargue el segundo formulario
  await browser.pause(3000);
  
  // Verificar la URL actual
  const currentUrl = await browser.getUrl();
  console.log('📍 URL actual en fillAccountForm:', currentUrl);
  
  // Si no estamos en la página de creación de cuenta, esperar más
  if (!currentUrl.includes('signup') && !currentUrl.includes('account')) {
    console.log('⚠️ No estamos en la página esperada, esperando 5 segundos más...');
    await browser.pause(5000);
  }
  
  // Esperar a que el campo de password sea visible
  const passwordField = await browser.$(SignupPage.passwordInput);
  await passwordField.waitForDisplayed({ timeout: 10000 });
  
  // Llenar campos obligatorios
  await browser.$(SignupPage.passwordInput).setValue('Password123');
  await browser.$(SignupPage.firstNameInput).setValue('Laura');
  await browser.$(SignupPage.lastNameInput).setValue('Test');
  await browser.$(SignupPage.addressInput).setValue('123 Main Street');
  await browser.$(SignupPage.countrySelect).selectByVisibleText('India');
  await browser.$(SignupPage.stateInput).setValue('Delhi');
  await browser.$(SignupPage.cityInput).setValue('New Delhi');
  await browser.$(SignupPage.zipcodeInput).setValue('110001');
  await browser.$(SignupPage.phoneInput).setValue('1234567890');
  
  console.log('✅ Formulario de cuenta llenado correctamente');
  await browser.pause(1000);
};

export const fillMinimalAccountForm = async () => {
  await browser.pause(4000);
  
  // Verificar URL
  const currentUrl = await browser.getUrl();
  console.log('📍 URL actual en minimal account:', currentUrl);
  
  // Esperar a que el campo de password sea visible
  const passwordField = await browser.$(SignupPage.passwordInput);
  const isVisible = await passwordField.waitForDisplayed({ timeout: 10000 }).catch(() => false);
  
  if (!isVisible) {
    console.log('❌ El formulario de cuenta no se cargó. URL actual:', currentUrl);
    throw new Error('No se pudo acceder al formulario de creación de cuenta');
  }
  
  // Llenar campos obligatorios mínimos
  await browser.$(SignupPage.passwordInput).setValue('Password123');
  await browser.$(SignupPage.firstNameInput).setValue('Pedro');
  await browser.$(SignupPage.lastNameInput).setValue('Minimo');
  await browser.$(SignupPage.addressInput).setValue('Calle 123');
  await browser.$(SignupPage.countrySelect).selectByVisibleText('India');
  await browser.$(SignupPage.stateInput).setValue('Delhi');
  await browser.$(SignupPage.cityInput).setValue('Nueva Delhi');
  await browser.$(SignupPage.zipcodeInput).setValue('110001');
  await browser.$(SignupPage.phoneInput).setValue('1234567890');
  
  console.log('✅ Formulario mínimo llenado correctamente');
  
  // Hacer clic en crear cuenta
  await browser.$(SignupPage.createAccountButton).click();
  await browser.pause(3000);
};