export class EmailHelper {
  static generateRandomEmail(): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `usuario_${timestamp}_${random}@testmail.com`;
  }
  
  static getExistingEmail(): string {
    return "laura_test_2025@mail.com";
  }
}