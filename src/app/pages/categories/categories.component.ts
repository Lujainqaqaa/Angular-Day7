import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent {
  private productService = inject(ProductService);
  private router = inject(Router);

  products = this.productService.getProducts();

  categories = [
    'laptops',
    'smartphones',
    'accessories',
    'gaming',
    'home appliances',
  ];

  selectedCategory = signal('laptops');

  productsInCategory(category: string) {
    return this.products.filter(product => product.category === category);
  }

  openDetails(id: number): void {
    this.router.navigate(['/products', id]);
  }
}