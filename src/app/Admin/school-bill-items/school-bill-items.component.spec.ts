import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchoolBillItemsComponent } from './school-bill-items.component';

describe('SchoolBillItemsComponent', () => {
  let component: SchoolBillItemsComponent;
  let fixture: ComponentFixture<SchoolBillItemsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SchoolBillItemsComponent]
    });
    fixture = TestBed.createComponent(SchoolBillItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
