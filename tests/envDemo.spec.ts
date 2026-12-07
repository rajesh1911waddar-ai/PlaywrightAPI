// to setup env - npm install dotenv
import{test, expect} from '@playwright/test'
import dotenv from 'dotenv'
dotenv.config()

test('Env Demo', async({request})=>{
console.log(process.env.BASE_URL)
const reponse = await request.get(`${process.env.BASE_URL}/products`)
expect(reponse.status()).toBe(200)
const responseBody = await reponse.json()
console.log(responseBody)

})