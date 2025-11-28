
import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Router } from '@angular/router';
import { Authservice } from '../service/authservice';
// import { Validationcomponent } from '../../../../shared/component/validationcomponent/validationcomponent';

@Component({
  selector: 'app-signin',
  imports: [ReactiveFormsModule],
  templateUrl: './signin.html',
  styleUrl: './signin.css',
})
export class Signin {
   authForm =new FormGroup({
      email: new FormControl('',[Validators.required,Validators.email]),
      password: new FormControl('',[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
    })
    
    errorMsg:string=''
    isloading=true
    isShowpassword=true
   
  private authservice = inject(Authservice)
  private router = inject(Router)
  
  
    sumbite(){
      this.isloading=false
      if(this.authForm.valid || !this.isloading){
        console.log(this.authForm.value);}
      // }else{
      //   this.authForm.get('rePassword')?.setValue("")
      //   this.authForm.markAllAsTouched()
      // }
  
      this.authservice.login(this.authForm.value).subscribe({
      next:(res)=>{
        console.log(res)
        this.isloading=true
        if(res.message=='success'){
          this.authservice.savetoken(res.token)
          this.router.navigate(['/home'])
          
        }
  
      },
      error:({error})=>{
        console.log(error);
        this.errorMsg=error.message
        this.isloading=true
      }
    })
    }

    showpassword(){
      this.isShowpassword=!this.isShowpassword
    }
}
