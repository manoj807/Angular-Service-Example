import { HttpClient, HttpHandler, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, map } from 'rxjs';
import { PostModel } from '../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class ApiPost
 {
      baseUrl="https://jsonplaceholder.typicode.com/"
      allPostsUrl=this.baseUrl+"posts"
   singlePostUrl=this.baseUrl+"posts/"
   postUrl=this.baseUrl+"posts"



  constructor(private httpClinet: HttpClient) { }


  // getAllPosts()
  // {
  //   // this.httpClinet.get(this.allPostsUrl).subscribe(
  //   //   ()=>{

  //   //   },
  //   //   ()=>{
        
  //   //   },
  //   //   ()=>{
        
  //   //   }

  //   // )

  //   this.httpClinet.get<PostModel[]>(this.allPostsUrl).subscribe(  {
  //     next:(response:PostModel[])=>{
  //      console.log("response"+response)
  //      this.posts=response
  //     },
  //     error:(err)=>{
  //       console.log("error"+err)
  //     },
  //     complete:()=>{
  //            console.log("complete with response")
  //     }
  //   }

  //   )

  // }

  getAllPost(): Observable<PostModel[]>{
    return this.httpClinet.get<PostModel[]>(this.allPostsUrl).pipe(
    //   map((post)=>{
    //     let newPost=post.map((p)=>({ ...p, concat:p.body }))
    //   return newPost;
    //  })

    map((posts)=>posts.map((post)=>({...post, content:post.body}))),

    catchError((error)=>{
      throw error
    })
    );
  }

  getSinglePost(postId:number){  

    const header=new HttpHeaders()
    header.append("Conter-Type", "application/json")
    const params=new HttpParams();
    params.append("title", "this is my title")
    params.append("sortBy", "title")

    return this.httpClinet.get<PostModel>(this.singlePostUrl+"/"+postId,{
      headers:header,
      params:params
    }).pipe(map((post)=>{

      //chnages
 
      post.content=post.body
      return post;

    }), catchError((error)=>{
      //do any with error
      console.log("error form catch operatior"+error)
      throw error
    })
  );

  }

  createPost(postModel:PostModel): Observable<PostModel>
  {
     const header=new HttpHeaders()
     header.append("Content-Type", "application/json");
     return this.httpClinet.post<PostModel>(this.postUrl, postModel,
      {
        headers:header
      });

  }


  
}
