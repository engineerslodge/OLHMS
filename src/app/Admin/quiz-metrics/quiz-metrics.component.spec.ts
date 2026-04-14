import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuizMetricsComponent } from './quiz-metrics.component';

describe('QuizMetricsComponent', () => {
  let component: QuizMetricsComponent;
  let fixture: ComponentFixture<QuizMetricsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [QuizMetricsComponent]
    });
    fixture = TestBed.createComponent(QuizMetricsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
