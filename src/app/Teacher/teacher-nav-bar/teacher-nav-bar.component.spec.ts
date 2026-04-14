import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeacherNavBarComponent } from './teacher-nav-bar.component';

describe('TeacherNavBarComponent', () => {
  let component: TeacherNavBarComponent;
  let fixture: ComponentFixture<TeacherNavBarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TeacherNavBarComponent]
    });
    fixture = TestBed.createComponent(TeacherNavBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
