
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Data, Router } from '@angular/router';
import { Product } from 'src/app/product.model';
import { ProductService } from 'src/app/services/product.service';
import { ShopService } from 'src/app/services/shop.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  currentCategory: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router,
    public shopService: ShopService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      this.products = data;

      this.route.data.subscribe((data: Data) => {
        this.currentCategory = data['category'] || null;
        if (this.currentCategory) {
          this.filteredProducts = this.products.filter(
            p => p.category === this.currentCategory
          );
        } else {
          this.filteredProducts = []; // don’t show all in home by default
        }
      });
    });
  }

  onSearch(query: string) {
    if (!query) {
      this.filteredProducts = [];
      return;
    }

    const lowerQuery = query.toLowerCase();
    this.filteredProducts = this.products.filter(
      p =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.category.toLowerCase().includes(lowerQuery) ||
        (p.description && p.description.toLowerCase().includes(lowerQuery))
    );
  }

  // Guarded Add to Cart
  addToCart(product: Product) {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.shopService.addToCart(product);
  }

  // Guarded Add to Wishlist
  addToWishlist(product: Product) {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.shopService.addToWishlist(product);
  }
}

