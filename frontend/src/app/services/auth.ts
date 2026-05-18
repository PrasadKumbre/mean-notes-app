import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth';

  constructor(private http: HttpClient) { }

  login(username: string, password: string): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/login`,
      { username, password },
      { withCredentials: true }  // send cookies with request
    );
  }

  logout(): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/logout`,
      {},
      { withCredentials: true }
    );
  }

  checkAuth(): Observable<any> {
    return this.http.get(
      `${this.apiUrl}/me`,
      { withCredentials: true }
    );
  }

  // Save login state in localStorage
  setLoggedIn(username: string): void {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('username', username);
  }

  // Clear login state
  clearLoggedIn(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
  }

  // Check if logged in locally
  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  // Get username
  getUsername(): string {
    return localStorage.getItem('username') || '';
  }
}