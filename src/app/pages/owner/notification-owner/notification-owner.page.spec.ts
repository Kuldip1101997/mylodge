import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotificationOwnerPage } from './notification-owner.page';

describe('NotificationOwnerPage', () => {
  let component: NotificationOwnerPage;
  let fixture: ComponentFixture<NotificationOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NotificationOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
