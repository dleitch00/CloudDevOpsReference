import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {CustomerModel} from '../models/customer.model';
import {ProductModel} from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class Customer {
  private apiUrl = 'http://localhost:3000/customers';

  constructor(private http: HttpClient) {}

  getCustomers(): Observable<CustomerModel[]> {
    return this.http.get<CustomerModel[]>(this.apiUrl);
  }

  getCustomerById( customerCode: number) : Observable<CustomerModel> {

    return this.http.get<CustomerModel>(`${this.apiUrl}/${customerCode}`)
  }

  addCustomer(customer: CustomerModel): Observable<CustomerModel> {
    return this.http.post<CustomerModel>(this.apiUrl, customer)
  }

  updateCustomer(customer: CustomerModel) : Observable<CustomerModel>
  {
    const escapeCustomerCode = encodeURIComponent(customer.customerCode);

    return this.http.put<CustomerModel>(`${this.apiUrl}/${escapeCustomerCode}`, customer);
  }

  deleteCustomer(customerCode: string) : Observable<void>
  {


    return this.http.delete<void>(`${this.apiUrl}/${customerCode}`);
  }
}

export { Customer as CustomerService };
