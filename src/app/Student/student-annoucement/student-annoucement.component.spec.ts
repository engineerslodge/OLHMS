import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentAnnoucementComponent } from './student-annoucement.component';

describe('StudentAnnoucementComponent', () => {
  let component: StudentAnnoucementComponent;
  let fixture: ComponentFixture<StudentAnnoucementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentAnnoucementComponent]
    });
    fixture = TestBed.createComponent(StudentAnnoucementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
