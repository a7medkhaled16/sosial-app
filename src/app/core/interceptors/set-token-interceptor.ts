import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Authservice } from '../auth/service/authservice';

// export const setTokenInterceptor: HttpInterceptorFn = (req, next) => {
//   const authservice = inject(Authservice)
  
//    req=req.clone({
//     setHeaders:{
//      token:authservice.gettoken()!
//     }
//   })
 
//   return next(req);
// };


export const setTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authservice = inject(Authservice);
  const token = authservice.gettoken();  // ✅ اجيب الـ token الأول
  
  // ✅ لو الـ token موجود، حطه في الـ request
  if (token) {
    req = req.clone({
      setHeaders: {
        token: token
      }
    });
  }
  
  // ✅ لو مفيش token، ابعت الـ request عادي بدون token
  return next(req);
};