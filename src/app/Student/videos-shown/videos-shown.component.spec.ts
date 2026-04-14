import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideosShownComponent } from './videos-shown.component';

describe('VideosShownComponent', () => {
  let component: VideosShownComponent;
  let fixture: ComponentFixture<VideosShownComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VideosShownComponent]
    });
    fixture = TestBed.createComponent(VideosShownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
