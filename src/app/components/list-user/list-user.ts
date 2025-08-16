import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { RandomeService } from '../../services/random.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-list-user',
  standalone: false,
  templateUrl: './list-user.html',
  styleUrl: './list-user.css',
  // providers:[UserService]
   providers:[RandomeService]
})
export class ListUser {

//  userServive:UserService;
  users:User[]|undefined;
  // constructor()
  // {
  //   this.userServive = new UserService();
    
  //}
  constructor(private userServive:UserService, private httpClient:HttpClient)
  {
    
  }

   getUsers()
    {
      this.users=this.userServive.getUsers()

       
   }
   
  


}
