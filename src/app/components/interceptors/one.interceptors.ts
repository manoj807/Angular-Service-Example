import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from "@angular/common/http";
import { EMPTY, map, Observable } from "rxjs";

export class OneInterceptor implements HttpInterceptor
{
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> 
    {
       console.log('before sending the request');
       //request : modify
       //req: immutable
      // console.log(req);
       //console.log("starting::"+req.headers.get("Content-Type"));
    //    const notLoginIn=true;
    //    if(notLoginIn)
    //    {
    //     return EMPTY
    //    }
     
       req=req.clone({
        headers: req.headers.set('Content-Type', 'application/json')
       })
       console.log("ending::"+req.headers.get("Content-Type"));
         const token="2332423234rrr"
         req=req.clone({headers: req.headers.set("Authorization", `Bearer ${token}`) })
         console.log('authorizrion::'+req.headers.get("Authorization"));

       return next.handle(req).pipe(

        map((data)=>{
          console.log("data from mao operator");
          console.log(data);
          if(data instanceof HttpResponse)
          { 
               console.log("response recived");
            // const ob =data.clone<any>({
            //  body:{}
            // })

            // return ob;

          }
   
            return data

        })
        
       );
    
    
    }



}