import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BillTenantPage } from './bill-tenant.page';

describe('BillTenantPage', () => {
  let component: BillTenantPage;
  let fixture: ComponentFixture<BillTenantPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BillTenantPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
