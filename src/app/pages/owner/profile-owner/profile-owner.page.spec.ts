import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileOwnerPage } from './profile-owner.page';

describe('ProfileOwnerPage', () => {
  let component: ProfileOwnerPage;
  let fixture: ComponentFixture<ProfileOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProfileOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
