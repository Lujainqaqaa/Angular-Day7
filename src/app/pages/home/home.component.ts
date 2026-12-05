import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  private productService = inject(ProductService);
  private router = inject(Router);

  products = this.productService.getProducts();
  availableCount = this.products.filter(product => product.isAvailable).length;
  discountedCount = this.products.filter(product => product.discount > 0).length;

  openDetails(id: number): void {
    this.router.navigate(['/products', id]);
  }
}
