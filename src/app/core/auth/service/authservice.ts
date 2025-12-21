import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
// import { jwtDecode } from "jwt-decode";

@Injectable({
  providedIn: 'root'
})
export class Authservice {
  constructor(private httpclient : HttpClient ,private router: Router){}

  register(data:any) :Observable<any>{
    return this.httpclient.post('https://linked-posts.routemisr.com/users/signup' , data)
  }
  login(data:any) :Observable<any>{
    return this.httpclient.post('https://linked-posts.routemisr.com/users/signin' , data)
  }
  savetoken(token:string):void{
    localStorage.setItem('authtoken',token)
  }
  gettoken():string | null{
    return localStorage.getItem('authtoken')
  }
  isauthenticated():boolean{
    return !!localStorage.getItem('authtoken')
  }
  logout(){
    this.router.navigate(['/signin'])
    localStorage.clear()
  }

  // decode(){
  //   try {
  //      const decodedHeader = jwtDecode(localStorage.getItem('authtoken')!);
  //     console.log(decodedHeader);
  //   } catch {
  //     this.logout()
  //   }
   
  // }
}
