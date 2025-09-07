const { pathsToModuleNameMapper } = require('ts-jest');
const { paths } = require('./tsconfig.json').compilerOptions;

/* @type {import('ts-jest/dist/types').InitialOptionsTsJest} */
/*module.exports = {
  preset: 'jest-preset-angular',
  globals: {
    'ts-jest': {
      useESM: true,
      stringifyContentPathRegex: '\\.(html|svg)$',
      tsconfig: '<rootDir>/tsconfig-esm.spec.json',
    },
  },
  collectCoverage: true,
  coverageReporters: ['lcov'],
  coverageDirectory: 'coverage/sgebrokersui',
  moduleNameMapper: pathsToModuleNameMapper( {}, {
    prefix: '<rootDir>/',
    tslib: 'tslib/tslib.es6.js',
  }),
  moduleNameMapper: {
    pathsToModuleNameMapper(paths, { prefix: '<rootDir>/' }),
    tslib: 'tslib/tslib.es6.js',
  },
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
};*/


//const { pathsToModuleNameMapper } = require('ts-jest');
const { compilerOptions } = require('./tsconfig');

module.exports = {
  preset: 'jest-preset-angular',
  roots: ['<rootDir>/src/'],
  globalSetup: 'jest-preset-angular/global-setup',
  globals: {
    'ts-jest': {
      useESM: true,
      stringifyContentPathRegex: '\\.(html|svg)$',
      tsconfig: '<rootDir>/tsconfig-esm.spec.json',
    },
  },
  testMatch: ['**/+(*.)+(spec).+(ts)'],
  setupFilesAfterEnv: ['<rootDir>/src/test.ts'],
  collectCoverage: true,
  coverageReporters: ['lcov'],
  coverageDirectory: 'coverage/sgebrokersui',
  moduleNameMapper: pathsToModuleNameMapper(compilerOptions.paths || {}, {
    prefix: '<rootDir>/'
  }),
  testPathIgnorePatterns: [
    "<rootDir>/src/app/components/static-reports/home-static-reports",
    "<rootDir>/src/app/components/static-reports/labeled",
    "<rootDir>/src/app/components/static-reports/po-import",
    "<rootDir>/src/app/components/static-reports/suppliers",
    "<rootDir>/src/app/components/static-reports/expense-concentrate",
	  "<rootDir>/src/app/components/static-reports/diot",
	  "<rootDir>/src/app/components/static-reports/fill-rate",
	  "<rootDir>/src/app/components/static-reports/detailed-fill-rate",
    "<rootDir>/src/app/components/shared",
    "<rootDir>/node_modules/",
    "<rootDir>/src/app/app.component.spec.ts",
    "<rootDir>/src/app/services/auth-guard.service.spec.ts",
    "<rootDir>/src/app/services/authentication.service.spec.ts",
    "<rootDir>/src/app/components/forgetpassword",
    "<rootDir>/src/app/components/header",
    "<rootDir>/src/app/components/flexible-reports/flex-edit-report",
    "<rootDir>/src/app/components/flexible-reports/view-report",
    "<rootDir>/src/app/components/flexible-reports/metadata",
    "<rootDir>/src/app/components/flexible-reports/home-flexible-reports",
    "<rootDir>/src/app/components/mod-recovery-pass",
    "<rootDir>/src/app/components/changepassword",
    "<rootDir>/src/app/components/dashboard",
    "<rootDir>/src/app/components/shared/error/page401",
    "<rootDir>/src/app/components/shared/error/page404",
    "<rootDir>/src/app/components/login",
    "<rootDir>/src/app/components/signup",
    "<rootDir>/src/app/components/forgetpassword",
    "<rootDir>/src/app/components/error",

  ],
};
