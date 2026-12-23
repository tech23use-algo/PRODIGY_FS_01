import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    constructor(private http: HttpClient) { }

    register(userData: any) {
        return this.http.post(
            'http://localhost:5000/api/auth/register',
            userData,
            { withCredentials: true }
        );
    }

    login(userData: any) {
        return this.http.post(
            'http://localhost:5000/api/auth/login',
            userData,
            { withCredentials: true }
        );
    }

    getProfile() {
        return this.http.get(
            'http://localhost:5000/api/auth/profile',
            { withCredentials: true }
        );
    }

    logout() {
        return this.http.post(
            'http://localhost:5000/api/auth/logout',
            {},
            { withCredentials: true }
        );
    }
}
