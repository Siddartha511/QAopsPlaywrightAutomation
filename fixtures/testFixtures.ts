import { test as base, expect } from '@playwright/test';
import { POmanager } from '../pageObject/POmanager';

type EcommerceFixtures = {
  ecommercePages: POmanager;
};

export const test = base.extend<EcommerceFixtures>({
  ecommercePages: async ({ page }, use) => {
    await use(new POmanager(page));
  },
});

export { expect };
