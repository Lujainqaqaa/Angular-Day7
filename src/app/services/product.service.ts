import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  // نحول أيقونة المنتج إلى صورة صغيرة تعمل بدون ملفات إضافية.
  private makeImage(icon: string): string {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180">
        <rect width="320" height="180" fill="#edf3ff"/>
        <text x="160" y="115" text-anchor="middle" font-size="76">${icon}</text>
      </svg>
    `;

    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  // بيانات المنتجات موجودة هون، وكل الصفحات بتقرأ منها.
  private products: Product[] = [
    {
      id: 1,
      name: 'gaming laptop',
      description: 'A laptop with a fast display and dedicated graphics for gaming.',
      price: 1000,
      category: 'laptops',
      image: this.makeImage('💻'),
      isAvailable: true,
      discount: 0.20,
    },
    {
      id: 2,
      name: 'student laptop',
      description: 'A lightweight laptop for notes, assignments, and video calls.',
      price: 480,
      category: 'laptops',
      image: this.makeImage('💻'),
      isAvailable: true,
      discount: 0,
    },
    {
      id: 3,
      name: 'smartphone pro',
      description: 'A phone with a large display and a high-resolution camera.',
      price: 650,
      category: 'smartphones',
      image: this.makeImage('📱'),
      isAvailable: true,
      discount: 0.15,
    },
    {
      id: 4,
      name: 'smartphone mini',
      description: 'A compact smartphone with enough power for everyday apps.',
      price: 320,
      category: 'smartphones',
      image: this.makeImage('📱'),
      isAvailable: false,
      discount: 0.10,
    },
    {
      id: 5,
      name: 'wireless headphones',
      description: 'Comfortable headphones for listening to music and taking calls.',
      price: 90,
      category: 'accessories',
      image: this.makeImage('🎧'),
      isAvailable: true,
      discount: 0.25,
    },
    {
      id: 6,
      name: 'wireless mouse',
      description: 'A compact mouse for your desk or travel bag.',
      price: 25,
      category: 'accessories',
      image: this.makeImage('🖱️'),
      isAvailable: true,
      discount: 0,
    },
    {
      id: 7,
      name: 'gaming controller',
      description: 'A wireless controller with responsive buttons and vibration.',
      price: 55,
      category: 'gaming',
      image: this.makeImage('🎮'),
      isAvailable: true,
      discount: 0.10,
    },
    {
      id: 8,
      name: 'gaming console',
      description: 'A home console with support for local multiplayer games.',
      price: 430,
      category: 'gaming',
      image: this.makeImage('🎮'),
      isAvailable: false,
      discount: 0,
    },
    {
      id: 9,
      name: 'coffee machine',
      description: 'A compact coffee machine with a removable water tank.',
      price: 120,
      category: 'home appliances',
      image: this.makeImage('☕'),
      isAvailable: true,
      discount: 0.15,
    },
    {
      id: 10,
      name: 'electric kettle',
      description: 'A kettle with automatic shutoff and a water level indicator.',
      price: 35,
      category: 'home appliances',
      image: this.makeImage('🫖'),
      isAvailable: true,
      discount: 0,
    },
    {
      id: 11,
      name: 'portable speaker',
      description: 'A Bluetooth speaker with a rechargeable battery.',
      price: 60,
      category: 'accessories',
      image: this.makeImage('🔊'),
      isAvailable: true,
      discount: 0.05,
    },
    {
      id: 12,
      name: 'business laptop',
      description: 'A laptop designed for office work and online meetings.',
      price: 780,
      category: 'laptops',
      image: this.makeImage('💻'),
      isAvailable: true,
      discount: 0,
    },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  getFinalPrice(product: Product): number {
    return product.price * (1 - product.discount);
  }
}