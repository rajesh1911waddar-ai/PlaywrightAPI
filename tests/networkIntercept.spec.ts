//https://react-shopping-cart-67954.firebaseapp.com/

import{test} from '@playwright/test'

test('Continue Intercept', async({page})=>{

    await page.route('**/products.json', async(route)=>{
        console.log('Product API Intercepted')
        await route.continue()

    })

    await page.goto('https://react-shopping-cart-67954.firebaseapp.com/')
    await page.waitForTimeout(3000)


})

test('Continue Intercept with some request', async({page})=>{

    await page.route('**/products.json', async(route)=>{
        console.log('Fresh Product API Intercepted')
        const request= route.request()
        console.log(request.url())
        console.log(request.method())
        console.log(request.headers())

        await route.continue()

    })

    await page.goto('https://react-shopping-cart-67954.firebaseapp.com/')
    await page.waitForTimeout(3000)


})

test('Abort Intercept', async({page})=>{

    await page.route('**/products.json',async (route)=>{
        console.log('Product API Blocked')
        await route.abort()

    })

    await page.goto('https://react-shopping-cart-67954.firebaseapp.com/')
    await page.waitForTimeout(5000)

})


test('Fullfill Intercept', async({page})=>{

    await page.route('**/products.json',async (route)=>{
        console.log('Mocking Product API Response')
        //Get real response
        const response = await route.fetch()
        //convert to JSON
        const body = await response.json()
        //Modify and Keep only three data
        body.products = body.products.slice(0,3)

        //Modified response back to UI
        await route.fulfill({
        response,
        body:JSON.stringify(body)

        })

    })

    await page.goto('https://react-shopping-cart-67954.firebaseapp.com/')
    await page.waitForTimeout(5000)

})
