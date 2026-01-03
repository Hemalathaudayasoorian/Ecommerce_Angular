import { Component, computed, inject, input, signal } from '@angular/core';
import { Product } from '../../models/product';
import { ProductCard } from '../../components/product-card/product-card';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { EcommerceStore } from '../../ecommerce-store';
import { ToggleWishlistButton } from '../../components/toggle-wishlist-button/toggle-wishlist-button';

@Component({
  selector: 'app-products-grid',
  imports: [
    ProductCard,
    MatSidenavModule,
    MatListModule,
    RouterLink,
    TitleCasePipe,
    ToggleWishlistButton,
  ],
  templateUrl: './products-grid.html',
  styleUrl: './products-grid.css',
})
export default class ProductsGrid {
  category = input<string>('all');
  store = inject(EcommerceStore);
  constructor() {
    this.store.setCategory(this.category);
  }
  /*   products = signal<Product[]>(
[]
); */

  /* filteredProducts = computed(() =>
    this.products().filter((p) =>
      this.category() === 'all' || p.category === this.category().toLowerCase()
      // this.category() === 'all' ? this.products : p.category === this.category().toLowerCase()
    )
  ); */

  categories = signal<string[]>(['all', 'accessories', 'clothing', 'electronics', 'home']);
}
