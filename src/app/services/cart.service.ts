import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})
export class CartService {
  cartItems: any[] = [];

  constructor() {
    // Load cart items from local storage if available
    const savedCart = localStorage.getItem('cart');
    this.cartItems = savedCart ? JSON.parse(savedCart) : [];
  }
  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  addToCart(product: any) {
    const existingItem = this.cartItems.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
      existingItem.totalPrice = existingItem.price * existingItem.quantity;
    } else {
      this.cartItems.push({ ...product, quantity: 1, totalPrice: product.price });
    }
    this.saveCart();
  }
  

  clearCart () {
    this.cartItems = [];
  }

  
  getItemCount() {
    return this.cartItems.length;
  }
  getItems() {
    return this.cartItems;
  }
}
