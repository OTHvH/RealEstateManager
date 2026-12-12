import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'customers',
    loadChildren: () =>
      import('./customers/customers.module').then((m) => m.CustomersModule),
  },
  {
    path: 'search-bar',
    loadChildren: () =>
      import('./search-bar/search-bar.module').then((m) => m.SearchBarModule),
  },
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then((m) => m.HomeModule),
  },
  {
    path: 'search-client',
    loadChildren: () =>
      import('./search-client/search-client.module').then((m) => m.SearchClientModule),
  },
  {
    path: 'see-preventive',
    loadChildren: () =>
      import('./see-preventive/see-preventive.module').then((m) => m.SeePreventiveModule),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
