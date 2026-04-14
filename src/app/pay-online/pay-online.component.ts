import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from '../Shared/apiservices.service';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-pay-online',
  templateUrl: './pay-online.component.html',
  styleUrls: ['./pay-online.component.css']
})
export class PayOnlineComponent {
  
  LoginData : any= [];
  loader : boolean  = false;
  loader2 : boolean  = false;
  hides: boolean =false;
  constructor( private apiservices :ApiservicesService, private toastr : ToastrService){}

  ngOnInit(): void {
  const storedData = sessionStorage.getItem('invoiceload');
  const storedData2 = sessionStorage.getItem('invoiceload2');
  if (storedData && storedData2) {
    // Parse and use the stored data
    this.hides=true;
    const paycheck = JSON.parse(storedData);
    const paycheck2 = JSON.parse(storedData2);
    this.payment = paycheck;
    this.billitems = paycheck2;
  } else {
    //console.log('No data found in sessionStorage under "invoiceload".');
    // Optionally initialize or redirect
    
  }
}

payment:any;
paidamount:any;

  CustomerInvoiceFinder(invoiceid:any){

    if(invoiceid ===""){
      this.toastr.error("Please Provide Invoice Number");
      return;
    }

    this.loader =true;
    this.apiservices.CustomerInvoiceFinder(invoiceid).subscribe({
      next:(d)=>{
        this.toastr.success("Invoice Found!");
        this.loader=false;
        this.hides =true;
        sessionStorage.setItem("invoiceload", JSON.stringify(d));
        this.payment =d;
          this.paidamount = this.payment.reduce((sum: number, course: any) => 
            sum + Number(course.AmountPaid || 0), 0);   
          this.BillFinder(invoiceid);
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Invoice Records Cannot be found at the Moment!");
        //console.log(err);
      }
    });
}

billitems:any=[];
BillFinder(invoiceid:any){   
    this.loader =true;
    this.apiservices.BillItems(invoiceid).subscribe({
      next:(d)=>{
        this.toastr.success("Invoice Found!");
        this.loader=false;   
        this.billitems =d;    
        sessionStorage.setItem("invoiceload2", JSON.stringify(d));       
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Invoice Records Cannot be found at the Moment!");
        //console.log(err);
      }
    });
}



closeBill(){
  sessionStorage.removeItem("invoiceload");
  this.hides=false;
}


title:any;
mysubaccount:any='';
subtotal:number=120;
// Paystack options setup
customeremail:any='';
options = {
  amount: this.subtotal * 100, 
  email: this.customeremail, 
  ref: uuidv4(),
};


updatePaystackOptions() {
  if (this.customeremail) {
    this.options = {
      amount: this.subtotal * 100,  
      email: this.customeremail,     
      ref: uuidv4(),                 
    };
  } else {
    console.error('Email not available when updating Paystack options');
  }
}

Checks(amt:any,emails:any){
  if(amt==="" || emails ===""){
    this.toastr.error("Please Provide Payment Amount and Email Address");
    return;
  }
    this.toastr.info("Payment  Selected ! ...")
    this.customeremail = emails;
    this.subtotal = amt;
    this.updatePaystackOptions();
}


paymentInit() {
  //console.log('Payment initialized');   
}

paymentDone(ref: any) {
  //console.log(ref)
  this.title = 'Payment successful';
  this.MakePay(ref.trxref);
}

// Payment failure callback
paymentCancel() {
  //console.log('Payment failed');
}

// Start payment process
startPayment() {
 //payment button 
}


MakePay(refs:any){
  this.loader2 =true;
  this.apiservices.MarkInvoicePaid(this.payment[0].InvoiceNo, this.subtotal , refs).subscribe({
    next: (d) =>{
      this.loader2=false;
      this.toastr.success("Payment Confirmed!");
      this.toastr.success("Thank you For your Payment!");
      this.CustomerInvoiceFinder(this.payment[0].InvoiceNo);
    },
    error:(err)=>{
      this.loader2=false;
      this.toastr.success("Payment Not Confirmed!");
      this.toastr.error(err.error.Message);
    }
  });
}


}
