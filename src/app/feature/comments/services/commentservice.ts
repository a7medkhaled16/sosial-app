import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class Commentservice {
  
  constructor(private httpclient:HttpClient){}


  createcomment(content:string,post:string):Observable<any>{
    return this.httpclient.post(environment.baseUrl + 'comments',{
      content,
      post
    })

  }
}
