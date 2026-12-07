// for schema validation - install npm install ajv 
import Ajv from "ajv";
import {test, expect} from '@playwright/test'

test('Schema Validation', async({request})=>{

   const response = await request.get('https://jsonplaceholder.typicode.com/users/1')
   expect(response.status()).toBe(200)
   const responsebody = await response.json()

   const userschema = {
    type: "object",
        properties: {
            id: { type: "number" },
            name: { type: "string" },
            username: { type: "string" },
            email: { type: "string" },
            address: {
                type: "object",
                properties: {
                    street: { type: "string" },
                    suite: { type: "string" },
                    city: { type: "string" },
                    zipcode: { type: "string" }
                },
                required: [
                    "street",
                    "suite",
                    "city",
                    "zipcode"
                ]
            },
            phone: { type: "string" },
            website: { type: "string" },
                company: {
                type: "object",
                properties: {
                    name: { type: "string" },
                    catchPhrase: { type: "string" },
                    bs: { type: "string" }
                },
                required: [
                    "name",
                    "catchPhrase",
                    "bs"
                ]
            }
        },
        required: [

            "id",
            "name",
            "username",
            "email",
            "address",
            "phone",
            "website",
            "company"
        ]

   }

   const ajv = new Ajv()
   const validate = ajv.compile(userschema)
   const isValid = validate(responsebody)
   expect(isValid).toBe(true)


})