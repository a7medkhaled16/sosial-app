// import { Component } from '@angular/core';

// @Component({
  // selector: 'app-signup',
  // imports: [ReactiveFormsModule],
  // templateUrl: './signup.html',
  // styleUrl: './signup.css',
// })
// export class Signup {

// }



import { Component, inject } from '@angular/core';
import {AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms"
// import { Validationcomponent } from '../../../../shared/component/validationcomponent/validationcomponent';
// import { Authservice } from '../../services/authservice';
import { Router } from '@angular/router';
import { Authservice } from '../service/authservice';
@Component({
   selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {

  private authservice = inject(Authservice)
  private router = inject(Router)
  private fb = inject(FormBuilder)

  authForm!:FormGroup
  formInit(){
this.authForm= this.fb.group({
  name: ['',[Validators.required,Validators.minLength(2),Validators.maxLength(20)]],
    email: ['',[Validators.required,Validators.email]],
    password: ['',[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
    rePassword: ['',[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
  dateOfBirth: ['',[Validators.required]],
  gender: ['',[Validators.required]],
},{validators:[this.repasswordmatch]})
  }

  
  errorMsg:string=''
  isloading=true
  repasswordmatch(control:AbstractControl){
   return control.get('password')?.value === control.get('rePassword')?.value?null:{mismatch:true}
  }



  sumbite(){
    this.isloading=false
    if(this.authForm.valid || !this.isloading){
      console.log(this.authForm.value);}
    
      const formVal = this.authForm.value;
      
      const body = {
    ...formVal,
    dateOfBirth: new Date(formVal.dateOfBirth).toISOString()
  };

    this.authservice.register(this.authForm.value).subscribe({
    next:(res)=>{
      console.log(res)
      this.isloading=true
      if(res.message=='success'){
        this.router.navigate(['/signin'])
      }

    },
    error:({error})=>{
      console.log(error);
      this.errorMsg=error.message
      this.isloading=true
    }
  })
  }

  ngOnInit(){
    this.formInit()
  }
}


