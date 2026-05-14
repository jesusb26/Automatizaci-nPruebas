export const config = {
  specs: ['./test/features/**/*.feature'],
  capabilities: [{
    browserName: 'chrome',
    'goog:chromeOptions': { args: ['--start-maximized'] }
  }],
  framework: 'cucumber',
  cucumberOpts: {
    require: ['./test/step-definitions/**/*.ts'],
    timeout: 60000
  },
  services: ['devtools'],
  reporters: [
    'spec',
    ['allure', { 
      outputDir: 'allure-results',
      disableWebdriverStepsReporting: false,
      disableWebdriverScreenshotsReporting: false,
      useCucumberStepReporter: true
    }]
  ],
  logLevel: 'info',
  autoCompileOpts: {
    autoCompile: true,
    tsNodeOpts: { transpileOnly: true, project: 'tsconfig.json' }
  }
};