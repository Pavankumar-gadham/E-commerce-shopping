import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/product.model';
import { ShopService } from 'src/app/services/shop.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: Product[] = [];
  total = 0;

  constructor(private shopService: ShopService) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.shopService.getCart();
    this.total = this.cartItems.reduce((sum, item) => sum + item.price, 0);
  }

  removeItem(id: number) {
    this.shopService.removeFromCart(id);
    this.loadCart();
  }

  clearCart() {
    this.shopService.clearCart();
    this.loadCart();
  }
}
