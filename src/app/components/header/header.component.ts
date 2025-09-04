import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { ShopService } from 'src/app/services/shop.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  isLoggedIn = false;
  cartCount = 0;
  wishlistCount = 0;
  isMenuOpen = false;

  constructor(public authService: AuthService, private router: Router, private shopService: ShopService) {}

  ngOnInit() {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.shopService.cartCount$.subscribe(count => this.cartCount = count);
    this.shopService.wishlistCount$.subscribe(count => this.wishlistCount = count);
  }

  toggleMenu() {
  this.isMenuOpen = !this.isMenuOpen;
}

closeMenu() {
  this.isMenuOpen = false;
}

  goHome() {
  this.router.navigate(['/home']);
}

  logout() {
    this.authService.logout();
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }
}
