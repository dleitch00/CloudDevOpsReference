import {Component, effect, signal} from '@angular/core';
import {ProductModel} from '../../models/product.model';
import {ProductService} from '../../services/product';
import {CurrencyPipe, DatePipe, PercentPipe} from '@angular/common';
import {Router} from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [
    CurrencyPipe,
    DatePipe,
    PercentPipe
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products = signal<ProductModel[]>([]);
  errorMessage = signal<string>('');

  constructor(private productService: ProductService, private router: Router)
  {
    //reactive function, runs when created, reruns when any signals inside of the effect change
    effect(() =>
    {
      //benefits of subscribing to an observable is that when it changes it will automatically be called
      this.productService.getProducts().subscribe({
        next: (data ) => this.products.set(data),
        error: (error) => {
          this.errorMessage.set('Error fetching products.');
          console.error('There was an error!', error);
        }
      });

    });
  }

  viewProductDetails(productCode: string){
    this.router.navigate(['/products', productCode])
}

}
