import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomeDashboardComponent } from './home-dashboard/home-dashboard.component';
import { MatIconModule } from '@angular/material/icon';


@NgModule({
  declarations: [
    HomeDashboardComponent
  ],
  imports: [
    CommonModule,
    HomeRoutingModule, MatIconModule,
  ]
})
export class HomeModule { }

// ng generate module seePreventive --routing
// ng generate component seePreventive/seePreventive-dashboard
// ng add @angular/material
// ng g @angular/material:nav mainNav
