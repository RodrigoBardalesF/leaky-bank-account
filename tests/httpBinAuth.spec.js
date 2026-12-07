// @ts-check
import { httpbinURL, Endpoints, Headers } from './constants';
import { test, expect } from './fixtures';
import { BearerAuth } from './models';

test('Test Case 5 - Authorize with Bearer Token on HTTPBin', async ({ request }) => {

  const newToken = new BearerAuth({
    token: 'my-token-123'
  });

  const response = await request.get(`${httpbinURL}${Endpoints.bearer}`, {
    headers: {
        'Authorization': `Bearer ${newToken.token}`,
    },
  })

  expect(response.status()).toBe(200)
 
  const body = await response.json();
  console.log(body);
});