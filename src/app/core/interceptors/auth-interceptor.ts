import { HttpInterceptorFn } from '@angular/common/http';
import { Authservice } from '../auth/service/authservice';
import { inject } from '@angular/core';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  
  return next(req);
};
