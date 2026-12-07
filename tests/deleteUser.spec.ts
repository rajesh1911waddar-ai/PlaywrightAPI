import{test, expect, request} from '@playwright/test'

test('Delete Users using Delete API Request', async({request})=>{

const response = await request.delete('https://jsonplaceholder.typicode.com/users/1')
expect(response.status()).toBe(200)

const responsebody = await response.json()

//Validate response is empty object
expect(responsebody).toEqual({})

})