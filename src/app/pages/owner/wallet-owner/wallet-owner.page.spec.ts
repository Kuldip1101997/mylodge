import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WalletOwnerPage } from './wallet-owner.page';

describe('WalletOwnerPage', () => {
  let component: WalletOwnerPage;
  let fixture: ComponentFixture<WalletOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(WalletOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
