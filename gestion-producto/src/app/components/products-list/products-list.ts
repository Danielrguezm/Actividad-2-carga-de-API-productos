import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products-list.html'
})
export class ProductsListComponent implements OnInit {

  products: any[] = [];

  constructor(private productService: ProductService) {}

  async ngOnInit() {
    await this.productService.loadProducts();
    this.products = this.productService.getProducts();
  }
}
