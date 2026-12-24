import {test, expect} from '@playwright/test';

test.only('GET API Test Example', async ({ request }) => {
  // Make a GET request to the API endpoint
  const response = await request.get('https://reqres.in/api/users/2');
  // Assert the response
  expect(response.status()).toBe(200);
  const text = await response.text();
  expect(text).toContain('Janet');

  console.log(await response.json());
});

test.only('POST API Test Example', async ({ request }) => {
  // Make a POST request to the API endpoint
  const response = await request.post('https://reqres.in/api/users', {
    data: {
      name: 'Sam Doe',
      job: 'Software Engineer'
    }
  });
  // Assert the response
  expect(response.status()).toBe(201);
  const json = await response.json();
  expect(json.name).toBe('Sam Doe');
  expect(json.job).toBe('Software Engineer');

  console.log(json);
}); 

test.only('PUT API Test Example', async ({ request }) => {
  // Make a PUT request to the API endpoint
  const response = await request.put('https://reqres.in/api/users/2', {
    data: {
      name: 'Jane Doe',
      job: 'Senior Software Engineer'
    }
  });
  // Assert the response
  expect(response.status()).toBe(200);
  const json = await response.json();
  expect(json.name).toBe('Jane Doe');
  expect(json.job).toBe('Senior Software Engineer');

  console.log(json);
}); 

test.only('DELETE API Test Example', async ({ request }) => {
  // Make a DELETE request to the API endpoint
  const response = await request.delete('https://reqres.in/api/users/2');
  // Assert the response
  expect(response.status()).toBe(204);
  console.log('User deleted successfully');
}); 
