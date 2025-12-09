import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyRequestOwnerPage } from './my-request-owner.page';

describe('MyRequestOwnerPage', () => {
  let component: MyRequestOwnerPage;
  let fixture: ComponentFixture<MyRequestOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MyRequestOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
