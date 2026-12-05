import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  private productService = inject(ProductService);
  private router = inject(Router);

  products = this.productService.getProducts();

  openDetails(id: number): void {
    this.router.navigate(['/products', id]);
  }
}
