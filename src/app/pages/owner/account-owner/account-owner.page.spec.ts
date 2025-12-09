import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountOwnerPage } from './account-owner.page';

describe('AccountOwnerPage', () => {
  let component: AccountOwnerPage;
  let fixture: ComponentFixture<AccountOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AccountOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
