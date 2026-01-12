import { Component, OnInit, HostListener, HostBinding  } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { LoginComponent } from 'src/app/login';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'site-header',
  templateUrl: './site-header.component.html',
  styleUrls: ['./site-header.component.css']
})
export class SiteHeaderComponent implements OnInit {
  modalRef?: BsModalRef;
  navFixed: boolean = false;
private scrollOffset: number = 250;
  constructor(
    private modalService: BsModalService,
    private toastr: ToastrService
  ) { }
  @HostBinding('class.open-nav') activeMobile: boolean = false;
  @HostListener('window:scroll')
 
onWindowScroll() {
  this.navFixed = (window.pageYOffset 
    || document.documentElement.scrollTop 
    || document.body.scrollTop || 0
  ) > this.scrollOffset;
}
  ngOnInit() {
  }
  onScrollTop(){
    document.body.scrollTop = document.documentElement.scrollTop = 0;
  }
  openLoginModal() {
    this.modalRef = this.modalService.show(LoginComponent,  Object.assign({}, { class: 'login-modal' }));
}

ngAfterViewInit() {
  
  this.activeMobile = false; 
}

noService() {
  this.toastr.error('Service not available!');
}

}