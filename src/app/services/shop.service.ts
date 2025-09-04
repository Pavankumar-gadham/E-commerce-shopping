
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../product.model';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class ShopService {
  constructor(private authService: AuthService) {
    // 🔹 Whenever user logs in/out, refresh counts
    this.authService.currentUser$.subscribe(() => {
      this.refreshCounts();
    });
  }

  private getCartKey(): string {
    const user = this.authService.getCurrentUser();
    return user ? `cart_${user.email}` : 'cart_guest';
  }

  private getWishlistKey(): string {
    const user = this.authService.getCurrentUser();
    return user ? `wishlist_${user.email}` : 'wishlist_guest';
  }

    getOrdersKey(): string {
    const user = this.authService.getCurrentUser();
    return user ? `orders_${user.email}` : 'orders_guest';
  }

  // Observables for dynamic count updates
  private cartCountSubject = new BehaviorSubject<number>(this.getCart().length);
  private wishlistCountSubject = new BehaviorSubject<number>(this.getWishlist().length);

  cartCount$ = this.cartCountSubject.asObservable();
  wishlistCount$ = this.wishlistCountSubject.asObservable();

  // ---------- CART ----------
  getCart(): Product[] {
    return JSON.parse(localStorage.getItem(this.getCartKey()) || '[]');
  }

  addToCart(product: Product) {
    let cart = this.getCart();
    cart.push(product);
    localStorage.setItem(this.getCartKey(), JSON.stringify(cart));
    this.cartCountSubject.next(cart.length);
    alert(`${product.name} added to cart!`);
  }

  removeFromCart(id: number) {
    let cart = this.getCart().filter(item => item.id !== id);
    localStorage.setItem(this.getCartKey(), JSON.stringify(cart));
    this.cartCountSubject.next(cart.length);
  }

  clearCart() {
    localStorage.removeItem(this.getCartKey());
    this.cartCountSubject.next(0);
  }

  // ---------- WISHLIST ----------
  getWishlist(): Product[] {
    return JSON.parse(localStorage.getItem(this.getWishlistKey()) || '[]');
  }

  addToWishlist(product: Product) {
    let wishlist = this.getWishlist();
    if (!wishlist.find(item => item.id === product.id)) {
      wishlist.push(product);
      localStorage.setItem(this.getWishlistKey(), JSON.stringify(wishlist));
      this.wishlistCountSubject.next(wishlist.length);
      alert(`${product.name} added to wishlist!`);
    }
  }

  removeFromWishlist(id: number) {
    let wishlist = this.getWishlist().filter(item => item.id !== id);
    localStorage.setItem(this.getWishlistKey(), JSON.stringify(wishlist));
    this.wishlistCountSubject.next(wishlist.length);
  }

  clearWishlist() {
    localStorage.removeItem(this.getWishlistKey());
    this.wishlistCountSubject.next(0);
  }

  // 🔹 Refresh counts based on current user
  refreshCounts() {
    this.cartCountSubject.next(this.getCart().length);
    this.wishlistCountSubject.next(this.getWishlist().length);
  }

  // ---------- ORDERS ----------
  getOrders(): Product[] {
    return JSON.parse(localStorage.getItem(this.getOrdersKey()) || '[]');
  }

  addOrder(items: Product[]) {
    let orders = this.getOrders();
    orders.push(...items); // add purchased items
    localStorage.setItem(this.getOrdersKey(), JSON.stringify(orders));
  }

  clearOrders() {
    localStorage.removeItem(this.getOrdersKey());
  }
}
