import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { ProfileComponent } from './profile/profile.component';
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
import { PrivayPolicyComponent } from './footerlinks/privay-policy/privay-policy.component';
import { ProductPricingComponent } from './product-pricing/product-pricing.component';
import { ShoppenationEnterpricesPlatformComponent } from './shoppenation-enterprices-platform/shoppenation-enterprices-platform.component';
import { AllDayPhygitalMobileEnvironmentComponent } from './all-day-phygital-mobile-environment/all-day-phygital-mobile-environment.component';
import { AdConnectTvOnCloudComponent } from './ad-connect-tv-on-cloud/ad-connect-tv-on-cloud.component';

const appRoutes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent},
  { path: 'buyer-protection', component: BuyerProtectionComponent},
  { path: 'cancellation-refund', component: CancellationRefundPolicyComponent},
  { path: 'advertisement', component: AdvertisementsUsComponent},
  { path: 'packaging-shipping', component: PackagingShippingComponent},
  { path: 'platform-csr', component: PlatformCsrComponent},
  { path: 'band-trust', component: BandTrustComponent},
  { path: 'tmc', component: TermsConditionComponent},
  { path: 'privacyPolicy', component: PrivayPolicyComponent},
  { path: 'goallday', component: GowithAlldayComponent},
  { path: 'aboutus', component: AboutUsComponent},
  { path: 'productPricing', component: ProductPricingComponent},

  { path: 'shoppenationEnterpricesPlatform', component: ShoppenationEnterpricesPlatformComponent},
  { path: 'allDayPhygitalMobileEnv', component: AllDayPhygitalMobileEnvironmentComponent},
  { path: 'adConnectTvOnCloud', component: AdConnectTvOnCloudComponent},

  
  
  { path: 'login', component: LoginComponent },

 // { path: 'register', component: RegisterComponent },
  { path: '**', pathMatch: 'full', component: PageNotFoundComponent }
 // { path: '**', component: NoPageFoundComponent }
  
];

export const routing = RouterModule.forRoot(appRoutes);


