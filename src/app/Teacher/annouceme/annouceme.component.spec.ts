import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnnoucemeComponent } from './annouceme.component';

describe('AnnoucemeComponent', () => {
  let component: AnnoucemeComponent;
  let fixture: ComponentFixture<AnnoucemeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AnnoucemeComponent]
    });
    fixture = TestBed.createComponent(AnnoucemeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
