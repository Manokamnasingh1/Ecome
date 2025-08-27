import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  currentUser: any;

  constructor(private router: Router, public cartService: CartService) {}

  ngOnInit() {
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.currentUser = JSON.parse(user);
    } else {
      // If not logged in, redirect to login
      this.router.navigate(['/login']);
    }
  }

 products = [
  { id: 1, name: 'Product 1', description: 'Description 1', price: 100, image: 'assets/Products/phone.jpg' },
  { id: 2, name: 'Product 2', description: 'Description 2', price: 200, image: 'assets/Products/laptop.jpg' },
  { id: 3, name: 'Product 3', description: 'Description 3', price: 300, image: 'assets/Products/mac.jpg' },
  { id: 4, name: 'Product 4', description: 'Description 4', price: 300, image: 'assets/Products/tab.jpg' },
  { id: 5, name: 'Product 5', description: 'Description 5', price: 400, image: 'assets/Products/led.jpg' }
];

  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert(`${product.name} has been added to your cart.`);
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}
