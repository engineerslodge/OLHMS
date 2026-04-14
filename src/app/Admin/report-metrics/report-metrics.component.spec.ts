import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportMetricsComponent } from './report-metrics.component';

describe('ReportMetricsComponent', () => {
  let component: ReportMetricsComponent;
  let fixture: ComponentFixture<ReportMetricsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReportMetricsComponent]
    });
    fixture = TestBed.createComponent(ReportMetricsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
