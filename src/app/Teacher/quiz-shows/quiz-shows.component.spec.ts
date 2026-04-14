import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuizShowsComponent } from './quiz-shows.component';

describe('QuizShowsComponent', () => {
  let component: QuizShowsComponent;
  let fixture: ComponentFixture<QuizShowsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [QuizShowsComponent]
    });
    fixture = TestBed.createComponent(QuizShowsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
