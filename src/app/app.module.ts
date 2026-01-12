import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { SiteLayoutComponent } from './_layout/site-layout/site-layout.component';
import { SiteHeaderComponent } from './_layout/site-header/site-header.component';
import { SiteFooterComponent } from './_layout/site-footer/site-footer.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { ProfileComponent } from './profile/profile.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { routing } from './app.routing';
import { CommonModule } from '@angular/common';  
import { NgxGalleryModule } from 'ngx-gallery-9';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { CarouselModule } from 'ngx-bootstrap/carousel';
import { ModalModule } from 'ngx-bootstrap/modal';
import { HttpClientModule } from '@angular/common/http';
import { TabsModule } from 'ngx-bootstrap/tabs';
import { MalihuScrollbarModule } from 'ngx-malihu-scrollbar';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { BuyerProtectionComponent } from './footerlinks/buyer-protection/buyer-protection.component';
import { CancellationRefundPolicyComponent } from './footerlinks/cancellation-refund-policy/cancellation-refund-policy.component';
import { AdvertisementsUsComponent } from './footerlinks/advertisements-us/advertisements-us.component';
import { PackagingShippingComponent } from './footerlinks/packaging-shipping/packaging-shipping.component';
import { PlatformCsrComponent } from './footerlinks/platform-csr/platform-csr.component';
import { BandTrustComponent } from './footerlinks/band-trust/band-trust.component';
import { TermsConditionComponent } from './footerlinks/terms-condition/terms-condition.component';
import { GowithAlldayComponent } from './gowith-allday/gowith-allday.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { JoinPartnerFormComponent } from './join-partner-form/join-partner-form.component';
import { PrivayPolicyComponent } from './footerlinks/privay-policy/privay-policy.component';
import { ProductPricingComponent } from './product-pricing/product-pricing.component';
import { ShoppenationEnterpricesPlatformComponent } from './shoppenation-enterprices-platform/shoppenation-enterprices-platform.component';
import { AllDayPhygitalMobileEnvironmentComponent } from './all-day-phygital-mobile-environment/all-day-phygital-mobile-environment.component';
import { AdConnectTvOnCloudComponent } from './ad-connect-tv-on-cloud/ad-connect-tv-on-cloud.component';

@NgModule({
  imports: [ 
    BrowserModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule, routing, 
    NgbModule,
    CommonModule,
   // NgxGalleryModule,
    BrowserAnimationsModule,
    CarouselModule.forRoot(),
    ToastrModule.forRoot(),
    ModalModule.forRoot(),
    TabsModule.forRoot(),
    MalihuScrollbarModule.forRoot(),
    BsDatepickerModule.forRoot(),
   ],
  declarations: [
    AppComponent,
    SiteLayoutComponent,
    SiteHeaderComponent,
    SiteFooterComponent,
    LoginComponent,  
    HomeComponent,
    ProfileComponent,
    BuyerProtectionComponent,
    CancellationRefundPolicyComponent,
    AdvertisementsUsComponent,
    PackagingShippingComponent,
    PlatformCsrComponent,
    BandTrustComponent,
    TermsConditionComponent,
    GowithAlldayComponent,
    AboutUsComponent,
    PageNotFoundComponent,
    JoinPartnerFormComponent,
    PrivayPolicyComponent,
    ProductPricingComponent,
    ShoppenationEnterpricesPlatformComponent,
    AllDayPhygitalMobileEnvironmentComponent,
    AdConnectTvOnCloudComponent,
 ],
  providers: [{provide: LocationStrategy, useClass: HashLocationStrategy}],
  bootstrap:    [ AppComponent ],
 schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class AppModule { }
