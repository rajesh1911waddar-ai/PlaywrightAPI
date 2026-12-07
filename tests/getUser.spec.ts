import{test, expect, request} from '@playwright/test'

test('Get Users using GET API Request', async({request})=>{

const response = await request.get('https://jsonplaceholder.typicode.com/users')
console.log(await response.json())
expect(response.status()).toBe(200)


})