import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuotePricePage } from './quote-price.page';

describe('QuotePricePage', () => {
  let component: QuotePricePage;
  let fixture: ComponentFixture<QuotePricePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(QuotePricePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
