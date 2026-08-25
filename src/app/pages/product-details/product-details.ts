import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Shop } from '../../services/shop';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {
  product = signal<any | null>(null);
  loading = signal(true);

  constructor(
    private route: ActivatedRoute,
    private shop: Shop
  ) {}

  async ngOnInit() {
    const id = Number(this.route.snapshot.queryParamMap.get('id'));

    try {
      const foundProduct = await this.shop.getProductById(id);
      this.product.set(foundProduct);
    } catch (error) {
      console.log('პროდუქტის დეტალების შეცდომა:', error);
      this.product.set(null);
    }

    this.loading.set(false);
  }
}