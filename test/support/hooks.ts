import { Before } from '@cucumber/cucumber';

Before(async () => {
  // Limpiar cookies y almacenamiento antes de cada escenario
  await browser.deleteCookies();
  await browser.execute(() => localStorage.clear());
  await browser.execute(() => sessionStorage.clear());
  await browser.pause(1000);
});