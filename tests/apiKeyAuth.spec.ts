import{test, expect, request} from '@playwright/test'

test('API Key Auth Validation', async({request})=>{

    const response = await request.get('https://api.thecatapi.com/v1/images/search',
        {
            headers:
            {
                'x-api-key':''

                
            }
        }

        )
    expect(response.status()).toBe(200)
    const responsebody = await response.json()
    console.log(responsebody)

    expect(Array.isArray(responsebody)).toBe(true)
    expect(responsebody.length).toBeGreaterThan(0)
    expect(responsebody[0]).toHaveProperty('id')
    expect(responsebody[0]).toHaveProperty('url')
    expect(responsebody[0]).toContain('https')
})