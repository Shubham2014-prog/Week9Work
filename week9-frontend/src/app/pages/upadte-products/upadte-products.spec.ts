import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpadteProducts } from './upadte-products';

describe('UpadteProducts', () => {
  let component: UpadteProducts;
  let fixture: ComponentFixture<UpadteProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpadteProducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpadteProducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
