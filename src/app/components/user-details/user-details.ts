import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-user-details',
  standalone: false,
  templateUrl: './user-details.html',
  styleUrl: './user-details.css',
  // providers:[UserService]
})
export class UserDetails {
  //private userService:UserService;
  users:User[]|undefined;
  // constructor(){
  //   this.userService=new UserService();
    
  // }

  constructor(private userService:UserService, private loginService:LoginService)
  {

  }

  getUsers()
  {
    this.loginService.login();
    this.users= this.userService.getUsers();
    console.log(this.users);
  }

}
