import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrdersOwnerPage } from './orders-owner.page';

describe('OrdersOwnerPage', () => {
  let component: OrdersOwnerPage;
  let fixture: ComponentFixture<OrdersOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(OrdersOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
