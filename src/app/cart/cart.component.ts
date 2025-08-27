
import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  checkoutData: any = {};
  orderPlaced = false;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    // Load cart items
    this.cartItems = this.cartService.getItems();

    // Load saved checkout form data (if any)
    const savedForm = localStorage.getItem('checkoutForm');
    if (savedForm) {
      this.checkoutData = JSON.parse(savedForm);
    }
  }

  // Cart functionality
  increase(itemId: number) {
    this.cartService.increaseQuantity(itemId);
    this.cartItems = this.cartService.getItems();
  }

  decrease(itemId: number) {
    this.cartService.decreaseQuantity(itemId);
    this.cartItems = this.cartService.getItems();
  }

  remove(itemId: number) {
    this.cartService.removeFromCart(itemId);
    this.cartItems = this.cartService.getItems();
  }

  clearCart() {
    this.cartService.clearCart();
    this.cartItems = [];
  }

  getGrandTotal() {
    return this.cartService.getTotalPrice();
  }

  // Save checkout form in real-time
  saveForm() {
    localStorage.setItem('checkoutForm', JSON.stringify(this.checkoutData));
  }

  // Place Order with simple validation
  placeOrder() {
    // Validate required fields
    if (!this.checkoutData.name || !this.checkoutData.address || !this.checkoutData.payment) {
      alert('❌ Please fill all required fields!');
      return;
    }

    if (this.cartItems.length === 0) {
      alert('❌ Your cart is empty!');
      return;
    }

    // Create order
    const order = {
      id: Date.now(),
      items: this.cartItems,
      total: this.getGrandTotal(),
      customer: this.checkoutData,
      date: new Date()
    };

    // Save to localStorage
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    existingOrders.push(order);
    localStorage.setItem('orders', JSON.stringify(existingOrders));

    // Clear cart and checkout form
    this.clearCart();
    localStorage.removeItem('checkoutForm');
    this.checkoutData = {};
    this.orderPlaced = true;

    alert('✅ Order placed successfully!');
  }
}






