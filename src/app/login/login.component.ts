import { Component, OnInit, ViewChild, ElementRef, TemplateRef, OnDestroy } from '@angular/core';
import { NgbModalConfig, NgbModal, NgbModalRef, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { FormGroup, Validators, FormControl } from '@angular/forms';

import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

declare var $:any;
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  providers: [NgbModalConfig, NgbModal, NgbActiveModal]
})
export class LoginComponent implements OnInit {
 // @ViewChild('loginModal') modalTemplate : TemplateRef<any>;
  baseUrl:string = "http://eguarddocshieldapi/carryr/b2b";
 // loginForm: FormGroup;
  submitted: boolean = false;
  constructor(private modalService: BsModalService,
     private bsModalRef: BsModalRef,
     private router: Router,
     private toastr: ToastrService) { 
    // this.loginForm = new FormGroup({
    //   mobile: new FormControl('', [Validators.required, Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]),
    //   password: new FormControl('', [Validators.required]),
     
    // });

  }

  close() {
    this.bsModalRef.hide();
}

  ngOnInit() {

  }
 
  gotoRegister(){
    this.close();
    this.router.navigate(['/register']);
   
  }


noService() {
  this.toastr.error('Service not available!');
}

 
  
}

