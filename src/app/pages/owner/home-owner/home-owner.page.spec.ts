import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeOwnerPage } from './home-owner.page';

describe('HomeOwnerPage', () => {
  let component: HomeOwnerPage;
  let fixture: ComponentFixture<HomeOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
