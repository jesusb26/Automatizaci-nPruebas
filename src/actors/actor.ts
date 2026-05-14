import { Actor } from '@serenity-js/core';
import { BrowseTheWeb } from '@serenity-js/web';
import { WebdriverIOConfig } from '@serenity-js/webdriverio';

export const actorCalled = (name: string) => {
  return Actor.named(name).whoCan(
    BrowseTheWeb.using(WebdriverIOConfig.from(process.env, 'chrome'))
  );
};