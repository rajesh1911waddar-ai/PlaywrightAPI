import { test, expect } from '@playwright/test'

test('API Chaining', async({request})=>{

    //Create new booking request
    const createBooking = await request.post('https://restful-booker.herokuapp.com/booking',
        {
            headers: {
                'Content-Type': 'application/json'
            },
            data: {
                "firstname": "Jim",
                "lastname": "Brown",
                "totalprice": 111,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2018-01-01",
                    "checkout": "2019-01-01"
                },
                "additionalneeds": "Breakfast"
            }

        }

)

expect(createBooking.status()).toBe(200)
const createResponsebody = await createBooking.json()
//console.log(createResponsebody)
const getBookingID = createResponsebody.bookingid
console.log(getBookingID)


///////////////////////////////////////////////////////////////////////

//Fetching booking id details

const getbookingID = await request.get(`https://restful-booker.herokuapp.com/booking/${getBookingID}`)
expect(getbookingID.status()).toBe(200)
const bookingIDResponse = await getbookingID.json()
console.log(bookingIDResponse)

/////////////////////////////////////////////////////////////////////////
//Genrating Token 
const creatToken = await request.post('https://restful-booker.herokuapp.com/auth',
{
    headers:{
        'Content-Type': 'application/json' 
    },
    data:
    {
        username : 'admin',
        password : 'password123'
    }

}

)
expect(creatToken.status()).toBe(200)
const tokenbody = await creatToken.json()
const tokenCreated = tokenbody.token
console.log("NewToken :", tokenCreated)

//////////////////////////////////
//Updating partial reuest using bookingid

const partialBookingUpdate = await request.put(`https://restful-booker.herokuapp.com/booking/${getBookingID}`,
{
        headers:
        {
           'Content-Type': 'application/json',
            'Cookie': `token=${tokenCreated}`
        },
        data:
        {
            "firstname": "Rajesh",
            "lastname": "Dan",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Lunch"
        }


}

)
expect(partialBookingUpdate.status()).toBe(200)
const partialResponse = await partialBookingUpdate.json()
console.log(partialResponse)

/////////////////////////////////////////////
//Deteing booking

const bookingDeleted = await request.delete(`https://restful-booker.herokuapp.com/booking/${getBookingID}`,
    { headers:
        {
           'Content-Type': 'application/json',
            'Cookie': `token=${tokenCreated}`
        },
    }
)

  expect(bookingDeleted.status()).toBe(201);
  console.log('Booking Deleted Successfully');

////////////////////////////////
//checking booking deleted successfully

const verifyDeletedBooking  = await request.get(`https://restful-booker.herokuapp.com/booking/${getBookingID}`,


)
expect(verifyDeletedBooking.status()).toBe(404)
console.log('Booking no longer available');

})

