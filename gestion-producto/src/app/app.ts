import { Component } from '@angular/core';
import { ProductsListComponent } from './components/products-list/products-list';
import { ProductFormComponent } from './components/product-form/product-form';
import { ProductFilterComponent } from './components/product-filter/product-filter';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ProductFilterComponent,
    ProductFormComponent,
    ProductsListComponent
  ],
  templateUrl: './app.html'
})
export class AppComponent {}
