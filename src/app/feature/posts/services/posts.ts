import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class Posts {
  constructor(private httpclient:HttpClient){}

  createpost(body:FormData):Observable<any>{
    return this.httpclient.post(environment.baseUrl + 'posts' , body)
  }

   getallposts():Observable<any>{
    return this.httpclient.get(environment.baseUrl + 'posts')
  }

}
