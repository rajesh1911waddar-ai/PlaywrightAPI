import{test, expect, request} from '@playwright/test'

test('Update Users using PUT API Request', async({request})=>{

const response = await request.put('https://jsonplaceholder.typicode.com/users/1',{

data:
{
    name: 'Simha Singh',
    username: 'Test Raj',
}

})
const responseBody = await response.json()
console.log(responseBody)
//status code
expect(response.status()).toBe(200)

//converting response into json objects
const responsebody = await response.json()

//check update values
expect(responsebody.name).toBe('Simha Singh')
expect(responsebody.username).toBe('Test Raj')

//object Validation
expect(typeof responseBody).toBe('object')

//id validation
expect(responseBody.id).toBe(1)

//field existance
expect(responseBody.name).toBeDefined()

//contains validation
expect(responsebody.username).toContain('Raj')

})