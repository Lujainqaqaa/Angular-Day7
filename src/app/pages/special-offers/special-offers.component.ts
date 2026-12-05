import { Component, inject } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.component.html',
  styleUrl: './special-offers.component.css',
})
export class SpecialOffersComponent {
  private productService = inject(ProductService);

  offers = this.productService.getProducts()
    .filter(product => product.discount > 0)
    .map(product => ({
      product: product,
      finalPrice: this.productService.getFinalPrice(product),
    }));
}