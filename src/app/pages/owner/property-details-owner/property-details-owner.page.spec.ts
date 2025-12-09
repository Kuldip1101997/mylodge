import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PropertyDetailsOwnerPage } from './property-details-owner.page';

describe('PropertyDetailsOwnerPage', () => {
  let component: PropertyDetailsOwnerPage;
  let fixture: ComponentFixture<PropertyDetailsOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PropertyDetailsOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
