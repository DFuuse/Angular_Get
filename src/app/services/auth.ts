import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private apiUrl = 'https://localhost:7113/api/v1/Auth/login';

  constructor(private http: HttpClient) {}

  login(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data)
      .pipe(
        tap((res: any) => {

          if(res.success){
            localStorage.setItem('token', res.data.token);
          }
        })
      );
  }

  logout() {
    localStorage.removeItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getRole(): string | null {

    const token = this.getToken();

    if(!token) return null;

    const decoded: any = jwtDecode(token);

    return decoded[
      'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'
    ];
  }

  getUserId(): string | null {

    const token = this.getToken();

    if(!token) return null;

    const decoded: any = jwtDecode(token);

    return decoded[
      'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'
    ];
  }
  
}
