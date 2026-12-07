import{test, expect} from '@playwright/test'

test('Oauth2 Access Token', async({request})=>{

   const tokenResponse =  await request.post('',
    {
        headers:{
            Accept:'application/jso'

        },
        form:
        {
            clientid:'',
            clientsecret:'',
            code:''
        }

    }

)

expect(tokenResponse.status()).toBe(200)
const tokebody = await tokenResponse.json()
console.log(tokebody)
const accessToken = tokebody.accessToken
console.log(accessToken)


//get token
const response = await request.get('',

    {
        headers:
        {
            Authorization:'',
            Accept:''

        }


    }

)
expect(response.status()).toBe(200)
const body = await response.json()
console.log(body)

})