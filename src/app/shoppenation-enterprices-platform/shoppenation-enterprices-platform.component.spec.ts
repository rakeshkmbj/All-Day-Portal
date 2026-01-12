import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppenationEnterpricesPlatformComponent } from './shoppenation-enterprices-platform.component';

describe('ShoppenationEnterpricesPlatformComponent', () => {
  let component: ShoppenationEnterpricesPlatformComponent;
  let fixture: ComponentFixture<ShoppenationEnterpricesPlatformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShoppenationEnterpricesPlatformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShoppenationEnterpricesPlatformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
