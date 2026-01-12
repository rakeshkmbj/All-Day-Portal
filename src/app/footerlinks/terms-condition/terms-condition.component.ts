import { Component, OnInit } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { JoinPartnerFormComponent } from 'src/app/join-partner-form/join-partner-form.component';

@Component({
  selector: 'app-terms-condition',
  templateUrl: './terms-condition.component.html',
  styleUrls: ['./terms-condition.component.css']
})
export class TermsConditionComponent implements OnInit {
  isContinueDisabled: boolean = true;
  isTermsDisclaimersAgreed: boolean = true;
  myInnerHeight: any;
  withcheckboxmyInnerHeight: any;
  modalRef?: BsModalRef;
  constructor(private modalService: BsModalService,
    private toastr: ToastrService) { }

  ngOnInit(): void {
    this.myInnerHeight = window?.innerHeight - 300 + 'px';
    this.withcheckboxmyInnerHeight= window.innerHeight - 300 + 'px';
  }

  changeCheck(event: any){
    this.isContinueDisabled = !event.target.checked;
  }

  openJoinAllDayModal() {
    this.modalRef = this.modalService.show(JoinPartnerFormComponent,  Object.assign({}, { class: 'login-modal' }));
}

}
