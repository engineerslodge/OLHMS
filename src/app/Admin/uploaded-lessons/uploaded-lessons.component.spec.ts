import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadedLessonsComponent } from './uploaded-lessons.component';

describe('UploadedLessonsComponent', () => {
  let component: UploadedLessonsComponent;
  let fixture: ComponentFixture<UploadedLessonsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UploadedLessonsComponent]
    });
    fixture = TestBed.createComponent(UploadedLessonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
