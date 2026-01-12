import { Component, OnInit } from '@angular/core';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-join-partner-form',
  templateUrl: './join-partner-form.component.html',
  styleUrls: ['./join-partner-form.component.css']
})
export class JoinPartnerFormComponent implements OnInit {
  isContinueDisabled: boolean = true;
  modalRef?: BsModalRef;
  constructor(private modalService: BsModalService, private bsModalRef: BsModalRef,
    private toastr: ToastrService) { }

  ngOnInit(): void {
  }
  
  

  changeCheck(event: any){
    this.isContinueDisabled = !event.target.checked;
  }

noService() {
  this.toastr.error('Service not available!');
}

close() {
  this.bsModalRef.hide();
}

}
