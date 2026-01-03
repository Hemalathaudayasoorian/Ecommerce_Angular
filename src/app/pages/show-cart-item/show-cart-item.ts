import { Component, computed, inject, input } from '@angular/core';
import { EcommerceStore } from '../../ecommerce-store';
import { CartItem } from '../../models/cart';
import { QtySelector } from '../../components/qty-selector/qty-selector';
import { MatButtonModule } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'show-cart-item',
  imports: [QtySelector, MatButtonModule, MatIcon],
  templateUrl: './show-cart-item.html',
  styleUrl: './show-cart-item.css',
})
export class ShowCartItem {
  store = inject(EcommerceStore);
  item = input.required<CartItem>();

  totalQty = computed(() => (this.item().product.price * this.item().quantity).toFixed(2));
}
