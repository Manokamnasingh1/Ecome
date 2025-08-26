import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  constructor(private cartService: CartService){}
  ngOnInit(): void {
    // Fetch cart items from a service or local storage
    this.cartItems = this.cartService.getItems();
    
  }
}
