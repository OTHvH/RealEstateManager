import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SeePreventiveDashboardComponent } from './see-preventive-dashboard/see-preventive-dashboard.component';

const routes: Routes = [
  {
    path: '',
    component: SeePreventiveDashboardComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SeePreventiveRoutingModule { }
