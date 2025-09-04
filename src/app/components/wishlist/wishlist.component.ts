import { Component, OnInit } from '@angular/core';
import { ShopService } from '../../services/shop.service';
import { Product } from 'src/app/product.model';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.css']
})
export class WishlistComponent implements OnInit {
  wishlistItems: Product[] = [];

  constructor(private shopService: ShopService) {}

  ngOnInit() {
    this.loadWishlist();
  }

  loadWishlist() {
    this.wishlistItems = this.shopService.getWishlist();
  }

  removeItem(id: number) {
    this.shopService.removeFromWishlist(id);
    this.loadWishlist();
  }

  moveToCart(product: Product) {
    // add to cart
    this.shopService.addToCart(product);

    // remove from wishlist
    this.shopService.removeFromWishlist(product.id);

    // reload UI
    this.loadWishlist();

    // show alert/notification
    alert(`${product.name} moved to cart 🛒`);
  }
}
