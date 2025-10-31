import {test , expect} from "@playwright/test";
import { loginRequest } from "../service/Login.service";
import { readFile } from "fs";
import { saveEnvVar } from "../utils/Utils";


test( "Admin can Do login Sueccessfully" , async ({request})=>{

    const payload = {

        email : "admin@roadtocareer.net",
        password : "1234"

    }

   const res =  await  loginRequest( request , payload );
   console.log(res);

   expect( res.message).toContain("Login successful");

   saveEnvVar( "Token" , res.token );



}  )
