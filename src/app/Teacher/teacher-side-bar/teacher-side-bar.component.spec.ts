import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeacherSideBarComponent } from './teacher-side-bar.component';

describe('TeacherSideBarComponent', () => {
  let component: TeacherSideBarComponent;
  let fixture: ComponentFixture<TeacherSideBarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TeacherSideBarComponent]
    });
    fixture = TestBed.createComponent(TeacherSideBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
