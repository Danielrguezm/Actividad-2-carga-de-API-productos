import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'https://jsonblob.com/api/1313446273633935360';

  private products: any[] = [];
  private filteredProducts: any[] = [];

  async loadProducts(): Promise<void> {
    const response = await fetch(this.apiUrl);
    this.products = await response.json();
    this.filteredProducts = [...this.products];
  }

  getProducts(): any[] {
    return this.filteredProducts;
  }

  addProduct(product: any): void {
    this.products.push(product);
    this.filteredProducts = [...this.products];
  }

  deleteProduct(id: string): void {
    this.products = this.products.filter(p => p.id !== id);
    this.filteredProducts = this.filteredProducts.filter(p => p.id !== id);
  }

  filterProducts(filters: any): void {
    this.filteredProducts = this.products.filter(p => {
      return (
        (!filters.name || p.name.toLowerCase().includes(filters.name.toLowerCase())) &&
        (!filters.category || p.category.toLowerCase().includes(filters.category.toLowerCase())) &&
        (!filters.price || p.price <= filters.price) &&
        (filters.active === '' || p.active === filters.active)
      );
    });
  }
}
