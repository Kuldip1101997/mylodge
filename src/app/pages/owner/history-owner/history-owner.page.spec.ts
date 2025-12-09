import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HistoryOwnerPage } from './history-owner.page';

describe('HistoryOwnerPage', () => {
  let component: HistoryOwnerPage;
  let fixture: ComponentFixture<HistoryOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HistoryOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
