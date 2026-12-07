import { test, expect } from '@playwright/test'

test('Get Users using GET API Request', async ({ request }) => {

const response = await request.get('https://jsonplaceholder.typicode.com/users')

//1.converting response into JSON
const data = await response.json()
console.log(data)

//Validating status code
expect(response.status()).toBe(200)

//3.Validating Array exists or not
expect(Array.isArray(data)).toBe(true)

//4.Validating Array length
expect(data.length).toBe(10)

//5.Validate Array Objects
const firstuser = data[0]
expect(firstuser.id).toBe(1)

//Validating field existence
expect(firstuser.name).toBeDefined()

//Validaing arrays value contains or not
expect(firstuser.email).toContain('Sincer')

//6.validate Nested Array Objects
expect(firstuser.address.city).toBe('Gwenborough')

//7.Validate Array Object DataType
expect(typeof firstuser.id).toBe('number')
expect(typeof firstuser.name).toBe('string')

//8.Validate Array empty Values
expect(firstuser.id).not.toBe('')

//8.Looping response
for(const users of data)
{
expect(users.address.zipcode).toBeDefined()
}




})