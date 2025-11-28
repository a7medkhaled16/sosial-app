import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Authservice } from '../auth/service/authservice';

export const setTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authservice = inject(Authservice)
  
   req=req.clone({
    setHeaders:{
     token:authservice.gettoken()!
    }
  })
 
  return next(req);
};
