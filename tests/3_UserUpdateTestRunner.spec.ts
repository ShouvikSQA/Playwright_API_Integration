import {test , expect} from "@playwright/test";
import { saveEnvVar , reloadEnv } from "../utils/Utils";
import { updateUserRequest } from "../service/UserUpdate.service";
import * as dotenv from "dotenv";
dotenv.config();

test("Admin can update user Via API" , async ( {request} )=>{


const payload = {
  "name": "Sanath",
  "email": "ahjdbhjsgfw423@getMaxListeners.com",
  "password": "1234",
  "phone_number": "01876472973",
  "nid": "12345678",
  "role": "Customer"
    }

    const response = await updateUserRequest( request , payload , process.env.Token , process.env.UserId );

    console.log(response);

    expect( response.message ).toContain("User updated");


    
})