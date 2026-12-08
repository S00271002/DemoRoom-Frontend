import type { HttpInterceptorFn } from '@angular/common/http';

export const apiCredentialsInterceptor: HttpInterceptorFn = (request, next) => {
  if (request.url.startsWith('http://localhost:3000/api/')) {
    return next(request.clone({ withCredentials: true }));
  }

  return next(request);
};