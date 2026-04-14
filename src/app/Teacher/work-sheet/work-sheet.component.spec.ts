import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkSheetComponent } from './work-sheet.component';

describe('WorkSheetComponent', () => {
  let component: WorkSheetComponent;
  let fixture: ComponentFixture<WorkSheetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WorkSheetComponent]
    });
    fixture = TestBed.createComponent(WorkSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
