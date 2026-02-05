import { Routes } from '@angular/router';
import {ProductList} from './product/product-list/product-list';
import {Dashboard} from './dashboard/dashboard';
import {ProductDetail} from './product/product-detail/product-detail';
import {CustomerDetail} from './customer/customer-detail/customer-detail';
import {CustomerList} from './customer/customer-list/customer-list';


export const routes: Routes = [
  { path: 'dashboard', redirectTo: '', pathMatch: "full"},
  { path: '', component: Dashboard, title: 'Dashboard'},
  { path: 'products', component: ProductList, title: 'Products'},
  { path: 'products/:productCode', component: ProductDetail, title: 'Product Details'},
  { path: 'customers', component: CustomerList, title: 'Customers'},
  { path: 'customers/:customerCode', component: CustomerDetail, title: 'Customer Details'}
];
