// @ts-check
// Shared fixture: import test/expect from here (not '@playwright/test' directly).
// Injects createdPetIds into each test and deletes every tracked id afterwards -
// push a pet's id here right after creating it, and cleanup is automatic.
import { test as base, expect } from '@playwright/test';
import { baseURL, Endpoints } from './constants';

export const test = base.extend({
  createdPetIds: async ({}, use) => {
    /** @type {number[]} */
    const ids = [];
    await use(ids);
  },
});

test.afterEach(async ({ request, createdPetIds }) => {
  for (const id of createdPetIds) {
    await request.delete(`${baseURL}${Endpoints.petById(id)}`);
  }
});

export { expect };
