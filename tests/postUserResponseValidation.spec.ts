import { test, expect } from '@playwright/test'

test('Create Users using POST API Request', async ({ request }) => {
const response = await request.post('https://jsonplaceholder.typicode.com/users', {
    data: 
    {
    name: 'Test User',
    email: 'test@email.com',
    }
})

//1.converting response into JSON
const data = await response.json()
console.log(data)

//Validating status code
expect(response.status()).toBe(201)

//3.Validating Array or not
expect(Array.isArray(data)).toBe(false)

//4.Validating response object field count
expect(Object.keys(data).length).toBe(3)

//5.Validate Array Objects
const firstuser = data
expect(firstuser.name).toBe('Test User')

//Validating field existence
expect(firstuser.name).toBeDefined()

//Validaing arrays value contains or not
expect(firstuser.name).toContain('Test')

//6.validate Nested Array Objects
expect(firstuser.email).toBe('test@email.com')

//7.Validate Array Object DataType
expect(typeof firstuser.name).toBe('string')
expect(typeof firstuser.email).toBe('string')

//8.Validate Array empty Values
expect(firstuser.name).not.toBe('')

//8.Looping response
for (const value of Object.values(data)) {
expect(value).toBeDefined()
}




})