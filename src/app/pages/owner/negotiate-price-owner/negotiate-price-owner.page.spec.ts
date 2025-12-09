import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NegotiatePriceOwnerPage } from './negotiate-price-owner.page';

describe('NegotiatePriceOwnerPage', () => {
  let component: NegotiatePriceOwnerPage;
  let fixture: ComponentFixture<NegotiatePriceOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NegotiatePriceOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
