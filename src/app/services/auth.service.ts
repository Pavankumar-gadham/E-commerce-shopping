
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private storageKey = 'users';
  private currentUserKey = 'currentUser';

  // 🔹 Observable to notify when user logs in/out
  private currentUserSubject = new BehaviorSubject<any>(this.getCurrentUser());
  currentUser$ = this.currentUserSubject.asObservable();

  register(user: any) {
    let users = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    users.push(user);
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }

  login(email: string, password: string): boolean {
    let users = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    let user = users.find((u: any) => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem(this.currentUserKey, JSON.stringify(user));
      this.currentUserSubject.next(user); // 🔹 notify subscribers
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem(this.currentUserKey);
    this.currentUserSubject.next(null); // 🔹 notify logout
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.currentUserKey) !== null;
  }

  getCurrentUser() {
    return JSON.parse(localStorage.getItem(this.currentUserKey) || 'null');
  }
}
