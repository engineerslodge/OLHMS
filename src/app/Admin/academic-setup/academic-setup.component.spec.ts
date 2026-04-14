import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcademicSetupComponent } from './academic-setup.component';

describe('AcademicSetupComponent', () => {
  let component: AcademicSetupComponent;
  let fixture: ComponentFixture<AcademicSetupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AcademicSetupComponent]
    });
    fixture = TestBed.createComponent(AcademicSetupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
