import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html'
})
export class ProductCardComponent {

  @Input() product: any;

  constructor(private productService: ProductService) {}

  deleteProduct() {
    this.productService.deleteProduct(this.product.id);
  }
}
