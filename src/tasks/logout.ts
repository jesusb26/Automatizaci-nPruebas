export const logout = async () => {
  try {
    const logoutLink = await browser.$('a[href="/logout"]');
    if (await logoutLink.isExisting()) {
      await logoutLink.click();
      await browser.pause(2000);
    }
  } catch (error) {
    console.log('No fue necesario cerrar sesión');
  }
};