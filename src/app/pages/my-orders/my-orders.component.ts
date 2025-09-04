import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/product.model';
import { ShopService } from 'src/app/services/shop.service';

@Component({
  selector: 'app-my-orders',
  templateUrl: './my-orders.component.html',
  styleUrls: ['./my-orders.component.css']
})
export class MyOrdersComponent implements OnInit {
  orders: Product[] = [];

  constructor(private shopService: ShopService) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.orders = this.shopService.getOrders();
  }
}
