import{test, expect, request} from '@playwright/test'

test('Validating Headers', async({request})=>{
    const requestheaders = 
    {
        'Content-Type':'application/json',
        'Accept':'application/json'
    }

const response = await request.get('https://jsonplaceholder.typicode.com/users/1',{
    headers: requestheaders,
    data:
    {
        "name": "Leanne Graham"
    }

})

console.log(response.headers())
const body = await response.json()
expect(response.status()).toBe(200)
expect(response.headers()['content-type']).toBeDefined()
expect(response.headers()['content-type']).toContain('application/json')




})