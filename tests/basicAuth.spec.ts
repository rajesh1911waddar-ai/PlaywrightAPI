//for Auth operation  - npm install --save-dev @types/node
import { test, expect } from "@playwright/test";

test('Basic Authentication', async ({ request }) => {

    const response = await request.get(
        'https://httpbin.org/basic-auth/user/passwd',
        {
            headers: {
                //Authorization: 'Basic ' + Buffer.from('user:passwd').toString('base64') 
            }
        }
    );
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.authenticated).toBe(true);
    expect(responseBody.user).toBe('user');
});