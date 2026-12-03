// @ts-check
import { test, expect } from './fixtures';
import { Pet, Category } from './models';

test('Test Case 3 - Update a Pet', async ({ request, createdPetIds }) => {
  const newPet = new Pet({
    name: `pet-${crypto.randomUUID()}`,
    status: 'available',
  });

  // TODO: create the pet; assert status code and push its id to createdPetIds for teardown

  const updatedPet = new Pet({
    id: newPet.id, // replace with the actual created pet id from the response
    name: newPet.name,
    category: new Category({
      id: Date.now(),
      name: crypto.randomUUID(),
    }),
    status: 'available',
  });

  // TODO: update the pet's category via PUT; assert status code and the response category name

  // TODO: retrieve the pet again and assert its category name matches the update
});
