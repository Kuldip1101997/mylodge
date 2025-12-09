import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactOwnerPage } from './contact-owner.page';

describe('ContactOwnerPage', () => {
  let component: ContactOwnerPage;
  let fixture: ComponentFixture<ContactOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ContactOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
