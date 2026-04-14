import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentpasswordComponent } from './studentpassword.component';

describe('StudentpasswordComponent', () => {
  let component: StudentpasswordComponent;
  let fixture: ComponentFixture<StudentpasswordComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentpasswordComponent]
    });
    fixture = TestBed.createComponent(StudentpasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
