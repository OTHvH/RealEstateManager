import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';


import { SearchClientDashboardComponent } from './search-client-dashboard/search-client-dashboard.component';
import { SearchClientRoutingModule } from './search-client-routing.module';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [SearchClientDashboardComponent,
  ],
  imports: [
    CommonModule, SearchClientRoutingModule,
    FormsModule, MatIconModule,
  ],
  exports: [SearchClientDashboardComponent],
})
export class SearchClientModule { }
