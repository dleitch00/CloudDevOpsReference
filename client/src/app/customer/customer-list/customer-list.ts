import {Component, effect, signal} from '@angular/core';
import {CustomerModel} from '../../models/customer.model';
import {CustomerService} from '../../services/customer';
import {Router} from '@angular/router';
import {CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-customer-list',
  imports: [
    CurrencyPipe,
  ],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.css',
})
export class CustomerList {
  customers = signal<CustomerModel[]>([]);
  errorMessage = signal<string>('');

  constructor(private customerService: CustomerService, private router: Router)
  {
    //reactive function, runs when created, reruns when any signals inside of the effect change
    effect(() =>
    {
      //benefits of subscribing to an observable is that when it changes it will automatically be called
      this.customerService.getCustomers().subscribe({
        next: (data ) => this.customers.set(data),
        error: (error) => {
          this.errorMessage.set('Error fetching customers.');
          console.error('There was an error!', error);
        }
      });

    });
  }

  viewCustomerDetails(customerCode: number){
    this.router.navigate(['/customers', String(customerCode)])
  }

}
