import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoresProductsComponent } from './stores-products.component';

describe('StoresProductsComponent', () => {
  let component: StoresProductsComponent;
  let fixture: ComponentFixture<StoresProductsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StoresProductsComponent]
    });
    fixture = TestBed.createComponent(StoresProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
