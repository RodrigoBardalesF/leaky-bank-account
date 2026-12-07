// @ts-check
import { baseURL, Endpoints, Headers } from './constants';
import { test, expect } from './fixtures';
import { Pet } from './models';

test('Test Case 1 - Create a Pet', async ({ request, createdPetIds }) => {
  const newPet = new Pet({
    name: `pet-${crypto.randomUUID()}`,
    status: 'available',
  });

  const response = await request.post(`${baseURL}${Endpoints.pet}`, {data:newPet})

  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toContain('application/json')
  expect(response.headers()[Headers.allowMethods.toLowerCase()]).toContain('DELETE')

  const createdPet = await response.json()
  createdPetIds.push(createdPet)

  expect(createdPet.name).toBe(newPet.name)
});
