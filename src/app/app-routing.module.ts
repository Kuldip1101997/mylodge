import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
const token = localStorage.getItem('token');
const userDetail = localStorage.getItem('userDetail');
let user: any = {}
if (userDetail) {
  user = JSON.parse(userDetail)
}

const routes: Routes = [
  {
    path: '',
    // redirectTo: token ? '/tabs/home' : '/sign-in',
    redirectTo: token ? user.type === 'TANANT' ? '/tabs/home' : '/tabs/home-owner' : '/sign-in',
    // redirectTo: '/tabs/home',
    pathMatch: 'full'
  },
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'sign-in',
    loadChildren: () => import('./pages/sign-in/sign-in.module').then(m => m.SignInPageModule)
  },
  {
    path: 'sign-up',
    loadChildren: () => import('./pages/sign-up/sign-up.module').then(m => m.SignUpPageModule)
  },
  {
    path: 'forgot-password',
    loadChildren: () => import('./pages/forgot-password/forgot-password.module').then(m => m.ForgotPasswordPageModule)
  },
  {
    path: 'home',
    loadChildren: () => import('./pages/home/home.module').then(m => m.HomePageModule)
  },
  {
    path: 'orders',
    loadChildren: () => import('./pages/orders/orders.module').then(m => m.OrdersPageModule)
  },
  {
    path: 'notification',
    loadChildren: () => import('./pages/notification/notification.module').then(m => m.NotificationPageModule)
  },
  {
    path: 'profile',
    loadChildren: () => import('./pages/profile/profile.module').then(m => m.ProfilePageModule)
  },
  {
    path: 'account',
    loadChildren: () => import('./pages/account/account.module').then(m => m.AccountPageModule)
  },
  {
    path: 'product-card',
    loadChildren: () => import('./components/product-card/product-card.module').then(m => m.ProductCardPageModule)
  },
  {
    path: 'product-details',
    loadChildren: () => import('./pages/product-details/product-details.module').then(m => m.ProductDetailsPageModule)
  },
  {
    path: 'quote-price',
    loadChildren: () => import('./pages/quote-price/quote-price.module').then(m => m.QuotePricePageModule)
  },
  {
    path: 'guest-details',
    loadChildren: () => import('./pages/guest-details/guest-details.module').then(m => m.GuestDetailsPageModule)
  },
  {
    path: 'selected-country',
    loadChildren: () => import('./components/selected-country/selected-country.module').then(m => m.SelectedCountryPageModule)
  },
  {
    path: 'upcomming-booking-card',
    loadChildren: () => import('./components/upcomming-booking-card/upcomming-booking-card.module').then(m => m.UpcommingBookingCardPageModule)
  },
  {
    path: 'chat',
    loadChildren: () => import('./pages/chat/chat.module').then(m => m.ChatPageModule)
  },
  {
    path: 'history',
    loadChildren: () => import('./pages/history/history.module').then(m => m.HistoryPageModule)
  },
  {
    path: 'contact',
    loadChildren: () => import('./pages/contact/contact.module').then(m => m.ContactPageModule)
  },
  {
    path: 'home-owner',
    loadChildren: () => import('./pages/owner/home-owner/home-owner.module').then(m => m.HomeOwnerPageModule)
  },
  {
    path: 'orders-owner',
    loadChildren: () => import('./pages/owner/orders-owner/orders-owner.module').then(m => m.OrdersOwnerPageModule)
  },
  {
    path: 'notification-owner',
    loadChildren: () => import('./pages/owner/notification-owner/notification-owner.module').then(m => m.NotificationOwnerPageModule)
  },
  {
    path: 'account-owner',
    loadChildren: () => import('./pages/owner/account-owner/account-owner.module').then(m => m.AccountOwnerPageModule)
  },
  {
    path: 'property-details-owner',
    loadChildren: () => import('./pages/owner/property-details-owner/property-details-owner.module').then(m => m.PropertyDetailsOwnerPageModule)
  },
  {
    path: 'property-booking-owner',
    loadChildren: () => import('./pages/owner/property-booking-owner/property-booking-owner.module').then(m => m.PropertyBookingOwnerPageModule)
  },
  {
    path: 'property-details-all-owner',
    loadChildren: () => import('./pages/owner/property-details-all-owner/property-details-all-owner.module').then(m => m.PropertyDetailsAllOwnerPageModule)
  },
  {
    path: 'negotiate-price-owner',
    loadChildren: () => import('./pages/owner/negotiate-price-owner/negotiate-price-owner.module').then(m => m.NegotiatePriceOwnerPageModule)
  },
  {
    path: 'chat-owner',
    loadChildren: () => import('./pages/owner/chat-owner/chat-owner.module').then(m => m.ChatOwnerPageModule)
  },
  {
    path: 'profile-owner',
    loadChildren: () => import('./pages/owner/profile-owner/profile-owner.module').then(m => m.ProfileOwnerPageModule)
  },
  {
    path: 'contact-owner',
    loadChildren: () => import('./pages/owner/contact-owner/contact-owner.module').then(m => m.ContactOwnerPageModule)
  },
  {
    path: 'history-owner',
    loadChildren: () => import('./pages/owner/history-owner/history-owner.module').then(m => m.HistoryOwnerPageModule)
  },
  {
    path: 'report-issue-tenant',
    loadChildren: () => import('./pages/tenant/report-issue-tenant/report-issue-tenant.module').then(m => m.ReportIssueTenantPageModule)
  },
  {
    path: 'issue-resolved-owner',
    loadChildren: () => import('./pages/owner/issue-resolved-owner/issue-resolved-owner.module').then(m => m.IssueResolvedOwnerPageModule)
  },
  {
    path: 'book-with-quote',
    loadChildren: () => import('./pages/tenant/book-with-quote/book-with-quote.module').then( m => m.BookWithQuotePageModule)
  },
  {
    path: 'orders-details-tenant',
    loadChildren: () => import('./pages/tenant/orders-details-tenant/orders-details-tenant.module').then( m => m.OrdersDetailsTenantPageModule)
  },
  {
    path: 'bill-tenant',
    loadChildren: () => import('./pages/tenant/bill-tenant/bill-tenant.module').then( m => m.BillTenantPageModule)
  },
  {
    path: 'wallet-owner',
    loadChildren: () => import('./pages/owner/wallet-owner/wallet-owner.module').then( m => m.WalletOwnerPageModule)
  },
  {
    path: 'my-request-owner',
    loadChildren: () => import('./pages/owner/my-request-owner/my-request-owner.module').then( m => m.MyRequestOwnerPageModule)
  },
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
