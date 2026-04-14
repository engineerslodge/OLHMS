import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportTranscriptComponent } from './report-transcript.component';

describe('ReportTranscriptComponent', () => {
  let component: ReportTranscriptComponent;
  let fixture: ComponentFixture<ReportTranscriptComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReportTranscriptComponent]
    });
    fixture = TestBed.createComponent(ReportTranscriptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
