import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrdersDetailsTenantPage } from './orders-details-tenant.page';

describe('OrdersDetailsTenantPage', () => {
  let component: OrdersDetailsTenantPage;
  let fixture: ComponentFixture<OrdersDetailsTenantPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(OrdersDetailsTenantPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
