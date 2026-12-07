// @ts-check
import { test, expect } from './fixtures';
import { Pet } from './models';
import { baseURL, Endpoints } from './constants';

test('Test Case 2 - Get a Pet by ID', async ({ request, createdPetIds }) => {
  const newPet = new Pet({
    id: Date.now(),
    name: `pet-${crypto.randomUUID()}`,
    status: 'available',
  });

    const response = await request.post(`${baseURL}${Endpoints.pet}`, {data:newPet})
  
    expect(response.status()).toBe(200)
  
    const createdPet = new Pet(await response.json())
    createdPetIds.push(createdPet)

    const getResponse = await request.get(`${baseURL}${Endpoints.petById(createdPet.id)}`)
    expect(getResponse.status()).toBe(200)

    const retrievedPet = await getResponse.json() 
    expect(retrievedPet.name).toBe(newPet.name)

});
