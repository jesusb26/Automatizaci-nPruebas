import { SignupPage } from '../ui/signupPage';

export const submitSignupForm = async () => {
  // Hacer clic en el botón Signup
  await browser.$(SignupPage.signupButton).click();
  console.log('🖱️ Clic en botón Signup');
  
  // Esperar a que la página navegue al siguiente paso
  await browser.pause(3000);
  
  // Verificar dónde estamos después del clic
  const currentUrl = await browser.getUrl();
  console.log('📍 URL después de Signup:', currentUrl);
  
  // Si la URL sigue siendo /login, algo salió mal
  if (currentUrl.includes('/login')) {
    // Buscar mensaje de error
    const errorMsg = await browser.$('p[style="color: red;"]');
    if (await errorMsg.isExisting()) {
      const errorText = await errorMsg.getText();
      console.log('❌ Error encontrado:', errorText);
      throw new Error(`Error en signup: ${errorText}`);
    }
  }
};