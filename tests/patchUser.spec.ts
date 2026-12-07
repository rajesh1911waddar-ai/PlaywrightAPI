import{test, expect} from '@playwright/test'

test('Partial update user using PATCH API request',async({request})=>{

const response = await request.put('https://jsonplaceholder.typicode.com/users/1',{
    data:
    {
        "name": "Leanne Graham",

    }

})

const  responsebody = await response.json()
console.log(responsebody)
expect(response.status()).toBe(200)

})

//idempotent
//means sending same request meultiple times however response result willbe same
//it will not applicable to POST request evertime new id gets generated