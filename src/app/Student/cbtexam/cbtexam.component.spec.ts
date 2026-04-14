import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CBTEXamComponent } from './cbtexam.component';

describe('CBTEXamComponent', () => {
  let component: CBTEXamComponent;
  let fixture: ComponentFixture<CBTEXamComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CBTEXamComponent]
    });
    fixture = TestBed.createComponent(CBTEXamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
