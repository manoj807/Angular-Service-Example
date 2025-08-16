import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { ThisReceiver } from '@angular/compiler';
import { Component } from '@angular/core';
import { PostModel } from '../../models/post.model';
import { Title } from '@angular/platform-browser';
import { ApiPost } from '../../services/api.post';

@Component({
  selector: 'app-post',
  standalone: false,
  templateUrl: './post.html',
  styleUrl: './post.css'
})
export class Post {
 
  posts:PostModel[]
  post:PostModel|undefined

  loading=false;

  constructor( private apiPostService:ApiPost) { 
    this.posts=[]
  }

  getAllPostsLocal()
  {
     this.apiPostService.getAllPost().subscribe({
      next:(response:PostModel[])=>{
        this.posts=response
      },
      error:(err)=>{
        console.log("error"+err)
      },
      complete:()=>{
             console.log("complete with response")
      }
     })
      
  }

  

  getLocalSinglePost()
  {
    this.loading=true;
    this.apiPostService.getSinglePost(1).subscribe(  {
      next:(response:any)=>{
       console.log("response"+response)
       this.post=response
      },
      error:(err)=>{
        console.log("error"+err)
        this.loading=false;
      },
      complete:()=>{
             console.log("complete with response")
             this.loading=false;
      }
    }

    )

  }

  //create new post
  createPost()
  {   
    let post=new PostModel(0,"this is first post", "this is body of. fist post", 2)
    console.log(post)
    this.apiPostService.createPost(post).subscribe({
      next:(response:PostModel)=>{
        console.log("createPost response"+response)
        //this.posts.push(response)
      },
      error:(err)=>{
        console.log("error"+err)
      },
      complete:()=>{
             console.log("complete with response")
      }
    })


  }

}
