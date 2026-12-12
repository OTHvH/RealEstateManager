import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PreventiveRoutingModule } from './preventive-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    PreventiveRoutingModule,
    ReactiveFormsModule,
    MatIconModule, FormsModule,
  ]
})
export class PreventiveModule { }
