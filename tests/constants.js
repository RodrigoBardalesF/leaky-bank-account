export const baseURL = 'https://petstore.swagger.io/v2';
export const httpbinURL = 'https://httpbin.org';

export const Endpoints = {
  //Petstore
  pet: '/pet',
  petById: (id) => `/pet/${id}`,
  //httpbin
  bearer: '/bearer'
};

export const Headers = {
  allowMethods: 'Access-Control-Allow-Methods',
};

// Test Case 5 (bearer auth against httpbin.org) is written from scratch -
// add the httpbin.org base URL/endpoint yourself as part of that test.
