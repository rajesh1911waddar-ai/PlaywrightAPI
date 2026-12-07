import{test, expect} from '@playwright/test'

test('Path and Query Params', async({request})=>{

const queryProduct = await request.get('https://dummyjson.com/products',
{
    params:
    {
          limit: 5,
          skip: 5
    }

}
)
expect(queryProduct.status()).toBe(200)
const productBody = await queryProduct.json()
console.log(productBody)
expect(productBody.products.length).toBe(5)

})