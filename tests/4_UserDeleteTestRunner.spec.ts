import {test , expect} from "@playwright/test";
import { saveEnvVar , reloadEnv } from "../utils/Utils";
import { deleteUserRequest } from "../service/UserDelete.service";
import * as dotenv from "dotenv";
dotenv.config();

test("Admin can delete user Via API" , async ( {request} )=>{



    const response = await deleteUserRequest( request , process.env.Token , process.env.UserId );

    console.log(response);

    expect( response.message ).toContain("User deleted successfully");


    
})