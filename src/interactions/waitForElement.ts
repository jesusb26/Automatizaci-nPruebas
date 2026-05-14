import { Interaction } from '@serenity-js/core';
import { ElementFinder } from '@serenity-js/web';

export const waitForElement = (element: ElementFinder): Interaction =>
  Interaction.where(`#actor waits for element`, async (actor) => {
    await element.isPresent();
  });