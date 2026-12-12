import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomersRoutingModule } from './customers-routing.module';
import { CustomersDashboardComponent } from './customers-dashboard/customers-dashboard.component';

import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { PreventiveDashboardComponent } from '../preventive/preventive-dashboard/preventive-dashboard.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    CustomersDashboardComponent, PreventiveDashboardComponent,

  ],
  imports: [
    CommonModule,
    CustomersRoutingModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule, FormsModule,
  ]
})
export class CustomersModule { }
