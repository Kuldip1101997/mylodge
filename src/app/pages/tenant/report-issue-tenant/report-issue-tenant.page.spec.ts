import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportIssueTenantPage } from './report-issue-tenant.page';

describe('ReportIssueTenantPage', () => {
  let component: ReportIssueTenantPage;
  let fixture: ComponentFixture<ReportIssueTenantPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportIssueTenantPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
