import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadChildren: () => import('../pages/home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'orders',
        loadChildren: () => import('../pages/orders/orders.module').then(m => m.OrdersPageModule)
      },
      {
        path: 'notification',
        loadChildren: () => import('../pages/notification/notification.module').then(m => m.NotificationPageModule)
      },
      {
        path: 'profile',
        loadChildren: () => import('../pages/profile/profile.module').then(m => m.ProfilePageModule)
      },
      {
        path: 'account',
        loadChildren: () => import('../pages/account/account.module').then(m => m.AccountPageModule)
      },
      {
        path: 'home-owner',
        loadChildren: () => import('../pages/owner/home-owner/home-owner.module').then(m => m.HomeOwnerPageModule)
      },
      {
        path: 'orders-owner',
        loadChildren: () => import('../pages/owner/orders-owner/orders-owner.module').then(m => m.OrdersOwnerPageModule)
      },
      {
        path: 'notification-owner',
        loadChildren: () => import('../pages/owner/notification-owner/notification-owner.module').then(m => m.NotificationOwnerPageModule)
      },
      {
        path: 'account-owner',
        loadChildren: () => import('../pages/owner/account-owner/account-owner.module').then(m => m.AccountOwnerPageModule)
      },
      {
        path: '',
        redirectTo: '/tabs/home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule { }
