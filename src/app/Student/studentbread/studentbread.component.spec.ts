import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentbreadComponent } from './studentbread.component';

describe('StudentbreadComponent', () => {
  let component: StudentbreadComponent;
  let fixture: ComponentFixture<StudentbreadComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentbreadComponent]
    });
    fixture = TestBed.createComponent(StudentbreadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
