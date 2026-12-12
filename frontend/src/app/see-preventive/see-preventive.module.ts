import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { MatIconModule } from '@angular/material/icon';
import { SeePreventiveDashboardComponent } from './see-preventive-dashboard/see-preventive-dashboard.component';
import { SeePreventiveRoutingModule } from './see-preventive-routing.module';


@NgModule({
  declarations: [
    SeePreventiveDashboardComponent
  ],
  imports: [
    CommonModule,
    SeePreventiveRoutingModule,
    MatIconModule,
  ]
})
export class SeePreventiveModule { }
