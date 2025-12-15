import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../product-card/product-card';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './products-list.html'
})
export class ProductsListComponent implements OnInit {

  constructor(public productService: ProductService) {}

  async ngOnInit() {
    await this.productService.loadProducts();
  }

  get products() {
    return this.productService.getProducts();
  }
}
