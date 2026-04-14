import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SampleQuizComponent } from './sample-quiz.component';

describe('SampleQuizComponent', () => {
  let component: SampleQuizComponent;
  let fixture: ComponentFixture<SampleQuizComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SampleQuizComponent]
    });
    fixture = TestBed.createComponent(SampleQuizComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
