import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IssueResolvedOwnerPage } from './issue-resolved-owner.page';

describe('IssueResolvedOwnerPage', () => {
  let component: IssueResolvedOwnerPage;
  let fixture: ComponentFixture<IssueResolvedOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(IssueResolvedOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
