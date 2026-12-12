import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchBarRoutingModule } from './search-bar-routing.module';
import { SearchBarDashboardComponent } from './search-bar-dashboard/search-bar-dashboard.component';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';


@NgModule({
  declarations: [SearchBarDashboardComponent],
  imports: [CommonModule, SearchBarRoutingModule,FormsModule, MatIconModule],
  exports: [SearchBarDashboardComponent],
})
export class SearchBarModule {}
