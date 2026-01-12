import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdConnectTvOnCloudComponent } from './ad-connect-tv-on-cloud.component';

describe('AdConnectTvOnCloudComponent', () => {
  let component: AdConnectTvOnCloudComponent;
  let fixture: ComponentFixture<AdConnectTvOnCloudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdConnectTvOnCloudComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdConnectTvOnCloudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
