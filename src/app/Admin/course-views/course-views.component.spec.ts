import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseViewsComponent } from './course-views.component';

describe('CourseViewsComponent', () => {
  let component: CourseViewsComponent;
  let fixture: ComponentFixture<CourseViewsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CourseViewsComponent]
    });
    fixture = TestBed.createComponent(CourseViewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
