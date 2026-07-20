import { Injectable } from '@angular/core';
import { LoginRequest } from '../models/login-request';
import { LoginResponse } from '../models/login-response';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  login(request: LoginRequest) {
    // Will call Web API later
  }

  logout() {
    // Will remove token later
  }

  getToken(): string | null {
    // Will return JWT later
    return null;
  }

  isLoggedIn(): boolean {
    // Will check login status later
    return false;
  }
}
