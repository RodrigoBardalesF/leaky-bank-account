// @ts-check
import { test, expect } from './fixtures';
import { baseURL, Endpoints } from './constants';


test('Test Case 4 - Get a Pet by an Invalid ID', async ({ request }) => {
  const invalidPetId = crypto.randomUUID();
  
      const getResponse = await request.get(`${baseURL}${Endpoints.petById(invalidPetId)}`)
      expect(getResponse.status()).toBe(400)
  

});
