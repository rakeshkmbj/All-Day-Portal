import { Component, ViewChild, TemplateRef, OnInit, AfterViewInit } from '@angular/core';
import { NgbModal, NgbModalConfig, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { BsModalService, BsModalRef, ModalDirective } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginComponent } from '../login';
declare var $: any;
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  baseUrl: string = "http://eguarddocshieldapi/carryr/b2b";
  modalRef?: BsModalRef;
  // @ViewChild('template') templateRef: TemplateRef<any>;
  images = [1, 2, 3, 4, 5, 6].map((n) => `../assets/images/${n}.jpg`);

  // couponForm: FormGroup;
  //  mobilemsg: {};
  // mobileMsg: boolean;
  coupon: any;
  Coupon: any;
  message: any;
  //submitted: boolean;


  constructor(
    private modalService: BsModalService,
    private toastr: ToastrService,
    private router: Router,
    private formBuilder: FormBuilder
  ) { }

  openLoginModal() {
    this.modalRef = this.modalService.show(LoginComponent, Object.assign({}, { class: 'login-modal' }));
  }

  ngOnInit() {
    this.startRightCarousel();

    this.isModalShown = true;
    if ($(window).width() < 768) {
      this.itemsPerSlide = 2;
    }

    setTimeout(() => {
      this.modalRef?.hide();
    }, 20000)

  }

  config = {
    backdrop: true,
    ignoreBackdropClick: true
  };


  @ViewChild('autoShownModal', { static: false }) autoShownModal?: ModalDirective;
  isModalShown = false;

  showModal(): void {
    this.isModalShown = true;
  }

  hideModal(): void {
    this.autoShownModal?.hide();
  }

  onHidden(): void {
    this.isModalShown = false;
  }


  itemsPerSlide = 4;
  singleSlideOffset = true;
  noWrap = true;

  slides = [
    { image: 'assets/images/ts_1.jpg', title: 'Grocery & Staples' },
    { image: 'assets/images/ts_2.jpg', title: 'Personal Care' },
    { image: 'assets/images/ts_3.jpg', title: 'Breakfast & Dairy' },
    { image: 'assets/images/ts_4.jpg', title: 'Noodles, Sauces & Instant Food' },
    { image: 'assets/images/ts_5.jpg', title: 'Beverages' },
    { image: 'assets/images/ts_6.jpg', title: 'Biscuits, Snacks & Chocolates' },
    { image: 'assets/images/ts_7.jpg', title: 'Stationery Supplies' },
    { image: 'assets/images/ts_8.jpg', title: 'Baby & Pet Care' },
  ];



  domainArrayList = [
    { domainId: '2', domainName: "Restaurants", domainImage: "assets/images/best-restaurants.jpg" },
    { domainId: '3', domainName: "Grocery and Organic", domainImage: "assets/images/food-beverages-testing-services-500x500.jpg" },
    { domainId: '4', domainName: "Fashion", domainImage: "assets/images/fashion.png" },
    { domainId: '5', domainName: "Electronics and Large Appliances", domainImage: "assets/images/Electronics and Large Appliances.jpeg" },
    { domainId: '6', domainName: "Home and Office Furniture ", domainImage: "assets/images/Home decor and furnishing.jpeg" },
    { domainId: '7', domainName: "Pharma and Medicos", domainImage: "assets/images/Pharma and Medicos.jpg" },
    { domainId: '8', domainName: "Home Décor and Furnishing", domainImage: "assets/images/Electronics and Large Appliances.jpeg" },
    { domainId: '9', domainName: "Pet Shoppe", domainImage: "assets/images/pet-shoppe.jpg" },
    { domainId: '10', domainName: "Garden and Outdoor", domainImage: "assets/images/Garden and Outdoor.jpeg" },
    { domainId: '11', domainName: "Food and Agro", domainImage: "assets/images/Food and Agro.jpeg" },
    { domainId: '12', domainName: "Automobile", domainImage: "assets/images/automobile.jpg" },
    { domainId: '13', domainName: "Health and Medical Equipments", domainImage: "assets/images/Kitchen and Dining.jpeg" },
    { domainId: '14', domainName: "Home Office & Automobile Services", domainImage: "assets/images/image-70957--113629.jpg" },
    { domainId: '15', domainName: "Automobile Spare Parts", domainImage: "assets/images/AutomobileSpareParts.jpeg" },
    { domainId: '16', domainName: "Kitchen and Dining", domainImage: "assets/images/Kitchen and Dining.jpeg" },
    { domainId: '17', domainName: "Electrical and Lighting", domainImage: "assets/images/Electric and Lighting.jpeg" },
    { domainId: '18', domainName: "Mobile and Entertainment Gadgets", domainImage: "assets/images/Mobile and Entertainment gadgets.jpeg" },
    { domainId: '19', domainName: "Sanitary Paints and Furnishings", domainImage: "assets/images/aaaa.jpg" },
    { domainId: '20', domainName: "De-Evento", domainImage: "assets/images/ssss.jpg" },

  ];

  interval = 4500;

  // number of manual slides (must match HTML count)
  rightSlideCount = 7;

  // active index
  rightActiveIndex = 0;

  // interval handle and timing
  private rightIntervalHandle: any = null;
  rightIntervalMs = 3500; // autoplay interval in ms

  ngOnDestroy() {
    // ... your existing ngOnDestroy cleanup ...
    this.clearRightInterval();
  }

  /* start autoplay */
  startRightCarousel() {
    this.clearRightInterval();
    this.rightIntervalHandle = setInterval(() => {
      this.rightActiveIndex = (this.rightActiveIndex + 1) % this.rightSlideCount;
    }, this.rightIntervalMs);
  }

  /* clear interval */
  clearRightInterval() {
    if (this.rightIntervalHandle) {
      clearInterval(this.rightIntervalHandle);
      this.rightIntervalHandle = null;
    }
  }

  /* pause on hover */
  pauseRightCarousel() {
    this.clearRightInterval();
  }

  /* resume on leave */
  resumeRightCarousel() {
    this.startRightCarousel();
  }

  /* user clicked an indicator */
  goToRight(index: number) {
    if (index < 0 || index >= this.rightSlideCount) return;
    this.rightActiveIndex = index;
    // restart autoplay timer so the selected slide stays the full interval
    this.startRightCarousel();

  }
}