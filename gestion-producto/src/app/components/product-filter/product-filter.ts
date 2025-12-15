import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-filter.html'
})
export class ProductFilterComponent {

  filters = {
    name: '',
    category: '',
    price: null as number | null,
    active: ''
  };

  constructor(private productService: ProductService) {}

  applyFilters() {
    this.productService.filterProducts(this.filters);
  }

  reset() {
    this.filters = {
      name: '',
      category: '',
      price: null,
      active: ''
    };
    this.productService.filterProducts(this.filters);
  }
}
