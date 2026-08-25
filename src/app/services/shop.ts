import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Shop {
  api = 'https://shopapi.stepacademy.ge/api';
  apiKey = 'f2b1ee93-4fb0-400b-a929-f7184857d2a7';

  async getProducts() {
    const response = await fetch(`${this.api}/products?Take=100&Page=1`, {
      headers: {
       'accept': 'application/json',
       'X-API-KEY': this.apiKey
      }
    });

    const data = await response.json();

    console.log('PRODUCTS:', data);

    return data.data.items;
  }

  async getProductById(id: number) {
    const products = await this.getProducts();

    return products.find((product: any) => Number(product.id) === Number(id));
  }
}