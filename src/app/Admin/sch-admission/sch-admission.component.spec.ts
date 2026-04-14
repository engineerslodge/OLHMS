import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchAdmissionComponent } from './sch-admission.component';

describe('SchAdmissionComponent', () => {
  let component: SchAdmissionComponent;
  let fixture: ComponentFixture<SchAdmissionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SchAdmissionComponent]
    });
    fixture = TestBed.createComponent(SchAdmissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
