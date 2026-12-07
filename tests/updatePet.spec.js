// @ts-check
import { test, expect } from './fixtures';
import { Pet, Category } from './models';
import { baseURL, Endpoints } from './constants';

test('Test Case 3 - Update a Pet', async ({ request, createdPetIds }) => {
  const newPet = new Pet({
    id: 214423,
    name: `pet-${crypto.randomUUID()}`,
    status: 'available',
  });

   const response = await request.post(`${baseURL}${Endpoints.pet}`, {data:newPet})
 
    expect(response.status()).toBe(200)
    const createdPet = await response.json()
    createdPetIds.push(createdPet)

  const updatedPet = new Pet({
    id: createdPet.id, // replace with the actual created pet id from the response
    name: newPet.name,
    category: new Category({
      id: Date.now(),
      name: crypto.randomUUID(),
    }),
    status: 'available',
  });
  
  const updatePet = await request.put(`${baseURL}${Endpoints.pet}`, {data:newPet})
  expect(updatePet.status()).toBe(200)
  const putResponse = await updatePet.json()
  createdPetIds.push(putResponse)


  const getResponse = await request.get(`${baseURL}${Endpoints.petById(updatedPet.id)}`)
  expect(getResponse.status()).toBe(200)

  const retrievedPet = await getResponse.json() 
expect(retrievedPet.name).toBe(updatedPet.name);  
  // TODO: update the pet's category via PUT; assert status code and the response category name

  // TODO: retrieve the pet again and assert its category name matches the update
});
