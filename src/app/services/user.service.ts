import { Injectable } from "@angular/core";
import { User } from "../models/user.model";
import { LoginService } from "./login.service";

//it is used to inject login service into user service
//@Injectable()

@Injectable({
    providedIn:'root'
})
export class UserService
{
    users :User[] = [];
    constructor(private loginService:LoginService)
    {
         console.log("object created :user servive")
        //fake data
        this.users=[
            new User("Manoj", "mk@gmail.com", "i am profession engineer"),
            new User("Vinod", "vk@gmail.com", "i am profession engineer"),
            new User("Suman", "suman@gmail.com", "i am profession engineer"),
            new User("Dyachand ", "dh@gmail.com", "i am profession engineer"),
            new User("Harsit", "hr@gmail.com", "i am profession engineer"),
        ]
    }

    getUsers():User[]
    {
        this.loginService.login();
       
     return this.users
       

     
    }

    
}