import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuizChecksComponent } from './quiz-checks.component';

describe('QuizChecksComponent', () => {
  let component: QuizChecksComponent;
  let fixture: ComponentFixture<QuizChecksComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [QuizChecksComponent]
    });
    fixture = TestBed.createComponent(QuizChecksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
