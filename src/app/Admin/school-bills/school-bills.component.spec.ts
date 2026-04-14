import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchoolBillsComponent } from './school-bills.component';

describe('SchoolBillsComponent', () => {
  let component: SchoolBillsComponent;
  let fixture: ComponentFixture<SchoolBillsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SchoolBillsComponent]
    });
    fixture = TestBed.createComponent(SchoolBillsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
