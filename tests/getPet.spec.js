// @ts-check
import { test, expect } from './fixtures';
import { Pet } from './models';

test('Test Case 2 - Get a Pet by ID', async ({ request, createdPetIds }) => {
  const newPet = new Pet({
    name: `pet-${crypto.randomUUID()}`,
    status: 'available',
  });

  // TODO: create the pet; assert status code and push its id to createdPetIds for teardown

  // TODO: retrieve the pet by id and assert status code

  // TODO: assert the retrieved pet's name matches the created pet's name
});
