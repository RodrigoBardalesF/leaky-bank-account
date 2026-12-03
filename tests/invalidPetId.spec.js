// @ts-check
import { test, expect } from './fixtures';

test('Test Case 4 - Get a Pet by an Invalid ID', async ({ request }) => {
  const invalidPetId = crypto.randomUUID();

  // TODO: send GET with the invalid id and assert status code is 400

  // Note: this will fail - the documentation says 400, the real API returns 404 (DEFECT-001).
  // Don't weaken the assertion to match the buggy actual behavior.
});
