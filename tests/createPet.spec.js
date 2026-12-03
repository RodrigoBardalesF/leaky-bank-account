// @ts-check
import { test, expect } from './fixtures';
import { Pet } from './models';

test('Test Case 1 - Create a Pet', async ({ request, createdPetIds }) => {
  const newPet = new Pet({
    name: `pet-${crypto.randomUUID()}`,
    status: 'available',
  });

  // TODO: send the create-pet request; assert status code, content type, and the Access-Control-Allow-Methods header

  // TODO: extract the created pet's id and push it to createdPetIds for teardown

  // TODO: assert the created pet's name matches
});
