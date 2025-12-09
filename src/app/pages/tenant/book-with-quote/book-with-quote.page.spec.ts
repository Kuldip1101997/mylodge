import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookWithQuotePage } from './book-with-quote.page';

describe('BookWithQuotePage', () => {
  let component: BookWithQuotePage;
  let fixture: ComponentFixture<BookWithQuotePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BookWithQuotePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
