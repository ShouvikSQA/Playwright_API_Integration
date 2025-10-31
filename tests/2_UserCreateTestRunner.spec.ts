import {test , expect} from "@playwright/test";
import { saveEnvVar , reloadEnv } from "../utils/Utils";
import { createUserRequest } from "../service/UserCreate.service";
import * as dotenv from "dotenv";
dotenv.config();

test("Admin can create user Via API" , async ( {request} )=>{


const payload = {
  "name": "Shouvik",
  "email": "ahjdbhjsgfw123@getMaxListeners.com",
  "password": "1234",
  "phone_number": "01876482973",
  "nid": "12345678",
  "role": "Customer"
    }

    const response = await createUserRequest( request , payload , process.env.Token );

    console.log(response);

    expect( response.message ).toContain("User created");

    saveEnvVar( "UserId" , response.user.id );
    reloadEnv();
    
})