import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllDayPhygitalMobileEnvironmentComponent } from './all-day-phygital-mobile-environment.component';

describe('AllDayPhygitalMobileEnvironmentComponent', () => {
  let component: AllDayPhygitalMobileEnvironmentComponent;
  let fixture: ComponentFixture<AllDayPhygitalMobileEnvironmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AllDayPhygitalMobileEnvironmentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllDayPhygitalMobileEnvironmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
