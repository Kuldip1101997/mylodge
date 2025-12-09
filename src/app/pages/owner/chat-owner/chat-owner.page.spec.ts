import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChatOwnerPage } from './chat-owner.page';

describe('ChatOwnerPage', () => {
  let component: ChatOwnerPage;
  let fixture: ComponentFixture<ChatOwnerPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ChatOwnerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
