import {APIRequestContext} from "@playwright/test"

let LoginUrl = "http://dmoney.roadtocareer.net/user/login";

export interface LoginPayload{
    email : string,
    password : string
}

export async function loginRequest( request : APIRequestContext , payload : LoginPayload  ) {

    const responseData = await request.post( LoginUrl , {  data : payload  } );

    const response = await responseData.json();
    return response;
    
}