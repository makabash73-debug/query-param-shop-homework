import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Shop } from '../../services/shop';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  products = signal<any[]>([]);
  loading = signal(true);

  constructor(private shop: Shop) {}

  async ngOnInit() {
    this.loading.set(true);

    try {
      const products = await this.shop.getProducts();
      this.products.set(products);
      console.log('PRODUCTS ARRAY:', products);
    } catch (error) {
      console.log('პროდუქტების წამოღების შეცდომა:', error);
      this.products.set([]);
    } finally {
      this.loading.set(false);
    }
  }
}