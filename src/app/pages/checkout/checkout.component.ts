import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/product.model';
import { ShopService } from 'src/app/services/shop.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  cartItems: Product[] = [];
  subtotal = 0;
  deliveryCharge = 50;
  total = 0;

  constructor(private shopService: ShopService) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.shopService.getCart();
    this.subtotal = this.cartItems.reduce((sum, item) => sum + item.price, 0);

    // Apply delivery charge only if cart is not empty
    this.total = this.cartItems.length > 0 ? this.subtotal + this.deliveryCharge : 0;
  }

  placeOrder() {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    // Save cart items into My Orders
    this.shopService.addOrder(this.cartItems);

    alert(`Order placed successfully! Total: ₹${this.total}`);

    // Clear the cart after placing order
    this.shopService.clearCart();
    this.loadCart();
  }
}
