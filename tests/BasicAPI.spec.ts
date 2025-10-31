import {test , expect} from "@playwright/test"

test.skip( "User List" , async(  {request}  )=>{

let response = await request.get("https://reqres.in/api/users?page=2" , {

    headers : {
        'x-api-key' : 'reqres-free-v1'
    }
} );

console.log ( await response.json()  )



}  )

let userId : string;

test.skip( "Create User" , async(  {request}  )=>{

let response = await request.post("https://reqres.in/api/users" , {

    data : {
       
    "name": "morpheus",
    "job": "leader"

    },

    headers : {
        'x-api-key' : 'reqres-free-v1'
    }
} );

console.log ( await response.json()  );

expect( response.status() ).toBe(201);

let resData = await response.json()  ;

userId = resData.id;

}  )

test.skip( "Update User" , async(  {request}  )=>{

let response = await request.put("https://reqres.in/api/users/"+userId  , {

    data : {
       
    "name": "Shouvik",
    "job": "QA"

    },

    headers : {
        'x-api-key' : 'reqres-free-v1'
    }
} );

console.log ( await response.json()  );

expect( response.status() ).toBe(200);



}  )



