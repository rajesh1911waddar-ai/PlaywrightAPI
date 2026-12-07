import{test, expect, request} from '@playwright/test'

test('Create Users using POST API Request', async({request})=>{

const response = await request.post('https://jsonplaceholder.typicode.com/users',{

data:
{
    name:'Test User',
    email:'test@email.com'
}

})
const responseBody = await response.json()
console.log(responseBody)
expect(response.status()).toBe(201)

})