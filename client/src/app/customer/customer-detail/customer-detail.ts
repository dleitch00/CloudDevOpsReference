import {Component, effect, signal} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {Toast} from 'bootstrap';
import {CustomerModel} from '../../models/customer.model';
import {CustomerService} from '../../services/customer';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-customer-detail',
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './customer-detail.html',
  styleUrl: './customer-detail.css',
})
export class CustomerDetail {

  customer = signal<CustomerModel | null>(null);
  modifiedCustomer = signal<CustomerModel>({} as CustomerModel);

  errorMessage = signal<string>('');
  isNewCustomer = signal<boolean>(false);

  // Toast State
  toastTitle = signal<string>('');
  toastMessage = signal<string>('');

  // Route parameter stored as a signal
  customerCode = signal<string | null>(null);

  constructor(
    private route: ActivatedRoute,
    private customerService: CustomerService,
    private router: Router
  )
  {                       // snapshot of the route when requesting the object
    this.customerCode.set(this.route.snapshot.paramMap.get('customerCode'));

    effect(() =>
    {
      const code = this.customerCode();
      if (code === '-1')
      {
        this.isNewCustomer.set(true);
        this.customer.set(null);
        this.modifiedCustomer.set({} as CustomerModel);
      }
      else
      {
        this.isNewCustomer.set(false);

        this.customerService.getCustomerById(Number(code)).subscribe({
          next: (data) => {
            this.customer.set(data);
            this.modifiedCustomer.set({ ...data }); // cloning for editing

            this.errorMessage.set('');

          },
          error: (error) => {
            this.errorMessage.set('Error fetching the customer');
            console.error('There was an error!', error);
          }
        });
      }


    });
  }

  saveChanges(): void
  {
    const currentCustomer = this.modifiedCustomer();

    if (this.isNewCustomer())
    {
      if (
        !currentCustomer.customerCode ||
        !currentCustomer.lastName ||
        !currentCustomer.firstName ||
        !currentCustomer.areaCode ||
        !currentCustomer.phoneNumber ||
        currentCustomer.balance === undefined ||
        currentCustomer.balance === null
      )
      {
        this.errorMessage.set('Values are required for all attributes except Initial');
        this.toastTitle.set('Error')
        this.toastMessage.set(this.errorMessage());
        this.showToast();
        return;
      }

      this.customerService.addCustomer(currentCustomer).subscribe({
        next: (newCustomer) =>
        {
          this.toastTitle.set('Customer information');
          this.toastMessage.set('Customer created successfully.');
          this.showToast();

          setTimeout(() =>
          {
            this.router.navigateByUrl('/', {skipLocationChange: true}).then(() =>
              this.router.navigate(['/customers', newCustomer.customerCode]));
          }, 2000);
        },
        error: (error) =>
        {
          console.error('Error creating customer: ', error);
          this.errorMessage.set('Error creating the customer.');
          this.toastTitle.set('Error');
          this.toastMessage.set(this.errorMessage());
          this.showToast();
        }
      });

      return;
    }

    // Update existing customer
    this.customerService.updateCustomer(currentCustomer).subscribe({
      next: (updatedCustomer) =>
      {
        this.customer.set({...updatedCustomer });
        this.modifiedCustomer.set({ ...updatedCustomer });
        this.toastTitle.set('Customer Information');
        this.toastMessage.set('Customer updated Successfully');
        this.showToast();
      },
      error: (error) =>
      {
        console.error('Error saving changes', error);
        this.errorMessage.set('Error updating the customer');
        this.toastTitle.set('Error');
        this.toastMessage.set('Error updating the customer');
        this.showToast();
      }
    });
  }

  deleteCustomer(): void
  {
    const currentCustomer = this.customer();
    if(!currentCustomer) return;

    const customerCode = currentCustomer.customerCode;

    this.customerService.deleteCustomer(String(customerCode)).subscribe({
      next: () =>
      {
        this.toastTitle.set('Customer Information');
        this.toastMessage.set('Customer deleted successfully');
        this.showToast();

        setTimeout(() =>
        {
          this.router.navigate(['/customers']);
        }, 2000)
      },
      error: (error) =>
      {
        console.error('Error deleting customer', error);
        this.errorMessage.set('Error deleting the customer.')
        this.toastTitle.set('Error');
        this.toastMessage.set(
          this.errorMessage() + ' (Is it being referenced by another entity?)0'
        );
        this.showToast();
      }
    });
  }

  discardChanges(): void
  {
    const original = this.customer();
    if(!original) return;

    this.modifiedCustomer.set({ ...original }); // creates a deep copy

    this.toastTitle.set('Customer Information');
    this.toastMessage.set('Changes discarded');
    this.showToast();
  }

  private showToast(): void
  {
    const toast = document.getElementById('toast');

    if (toast)
    {
      const toastBootstrap = Toast.getOrCreateInstance(toast);
      toastBootstrap.show();
    }
  }

}
