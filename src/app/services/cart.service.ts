import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})
export class CartService {
  cartItems: any[] = [];

  constructor() {
    const savedCart = localStorage.getItem('cart');
    this.cartItems = savedCart ? JSON.parse(savedCart) : [];
  }

  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  // Add product to cart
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

  // Remove one item completely
  removeFromCart(productId: number) {
    this.cartItems = this.cartItems.filter(item => item.id !== productId);
    this.saveCart();
  }

  // Increase quantity
  increaseQuantity(productId: number) {
    const item = this.cartItems.find(i => i.id === productId);
    if (item) {
      item.quantity += 1;
      item.totalPrice = item.price * item.quantity;
      this.saveCart();
    }
  }

  // Decrease quantity
  decreaseQuantity(productId: number) {
    const item = this.cartItems.find(i => i.id === productId);
    if (item) {
      item.quantity -= 1;
      if (item.quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.totalPrice = item.price * item.quantity;
        this.saveCart();
      }
    }
  }

  // Clear all items
  clearCart() {
    this.cartItems = [];
    localStorage.removeItem('cart');
  }

  // Get total item count
  getItemCount() {
    return this.cartItems.reduce((count, item) => count + item.quantity, 0);
  }

  // Get all cart items
  getItems() {
    return this.cartItems;
  }

  // Get total price of cart
  getTotalPrice() {
    return this.cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
  }
}


