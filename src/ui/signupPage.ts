export class SignupPage {
  // Primer formulario
  static signupLink = 'a[href="/login"]';
  static nameInput = 'input[data-qa="signup-name"]';
  static emailInput = 'input[data-qa="signup-email"]';
  static signupButton = 'button[data-qa="signup-button"]';
  
  // Segundo formulario (creación de cuenta)
  static passwordInput = 'input[data-qa="password"]';
  static firstNameInput = 'input[data-qa="first_name"]';
  static lastNameInput = 'input[data-qa="last_name"]';
  static addressInput = 'input[data-qa="address"]';
  static countrySelect = 'select[data-qa="country"]';
  static stateInput = 'input[data-qa="state"]';
  static cityInput = 'input[data-qa="city"]';
  static zipcodeInput = 'input[data-qa="zipcode"]';
  static phoneInput = 'input[data-qa="mobile_number"]';
  static createAccountButton = 'button[data-qa="create-account"]';
  
  // Mensajes
  static accountCreatedMessage = 'h2[data-qa="account-created"]';
  static errorMessage = 'p[style="color: red;"]';
}