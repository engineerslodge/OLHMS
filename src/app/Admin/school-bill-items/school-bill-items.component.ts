import { Component } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { EditorConfig, ST_BUTTONS } from 'ngx-simple-text-editor';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-school-bill-items',
  templateUrl: './school-bill-items.component.html',
  styleUrls: ['./school-bill-items.component.css']
})
export class SchoolBillItemsComponent {
loader:boolean=false;
    loader2:boolean=false;
    name :any;
    email:any;
    currentPage: number = 1;
    pageSize: number = 50;
  
    html : String = '';
    editorContent : string =''; 
    safeEditorContent: SafeHtml ='';
  
    config: EditorConfig = {
      placeholder: 'Type something...',
      buttons: ST_BUTTONS,
    };
  
    studentname:any;
    studentid:any;
    invoiceid:any;

constructor( private apiservices :ApiservicesService, private toastr : ToastrService, private route: ActivatedRoute){}
     
ngOnInit() {
  this.name  = localStorage.getItem("adminname");
  this.email = localStorage.getItem("email");
 
  this.route.queryParams.subscribe(params => {
    const inv = params['Inv'];
    const id = params['ID'];
    const idn = params['IDN'];

    this.studentname = idn;
    this.studentid = id;
    this.invoiceid = inv;
   
    this.AutoImportInvoice(id,inv);
    this.getImportinvoiceBill(this.invoiceid);
    this.StudentDetails();
    this.GetAcademicSetup();
    this.PaymentMade();
  });

  }

  AutoImportInvoice(id:any,inv:any){
  this.loader=true;
  this.apiservices.AutoImportInvoice(id,inv,localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
          this.loader=false;         
        },
        error:(err)=>{
          this.loader=false;
          // this.apiservices.safeError("Erorr Occurred While Fetching Data!");
          console.log(err);
        }
    });
  }

  get totalItems(): number {
    return this.billitem.length;
  }
  
  onPageChange(page: number): void {
    this.currentPage = page;
  }

  info:any=[];
StudentDetails(){
this.loader=true;
    this.apiservices.StudentDetails(localStorage.getItem("ohlmstoken"),this.studentid).subscribe({
        next:(d)=>{
          this.loader=false;  
          this.info = d;  
        },
        error:(err)=>{
          this.loader=false;
          this.apiservices.safeError("No Record Found!");
          console.log(err);
        }
    });
}

  billitem:any=[];
  totalpay:any;
  getImportinvoiceBill(id:any){
    this.loader=true;
    this.apiservices.getImportinvoiceBill(localStorage.getItem("ohlmstoken"),id).subscribe({
        next:(d)=>{
          this.loader=false;  
          this.billitem = d;    
            this.totalpay = this.billitem.reduce((sum: number, course: any) => 
            sum + Number(course.Amount || 0), 0);   
        },
        error:(err)=>{
          this.loader=false;
          this.apiservices.safeError("No Record Found!");
          console.log(err);
        }
    });
  }

  reset(){
this.loader=true;
    this.apiservices.ResetBill(localStorage.getItem("ohlmstoken"),this.invoiceid).subscribe({
        next:(d)=>{
          this.loader=false;  
          this.toastr.success("Bill Reset and Calculated")
            this.AutoImportInvoice(this.studentid,this.invoiceid);
            this.getImportinvoiceBill(this.invoiceid);
            this.StudentDetails();
            this.GetAcademicSetup();
            this.PaymentMade();
        },
        error:(err)=>{
          this.loader=false;
          this.apiservices.safeError("No Record Found!");
          console.log(err);
        }
    });
  }

  acada:any=[];
  GetAcademicSetup(){
  this.loader =true;
  this.apiservices.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.acada =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}

paidamount:any;
  payment:any=[];
  PaymentMade(){
  this.loader =true;
  this.apiservices.GetInvoicePayment(localStorage.getItem("ohlmstoken"),this.invoiceid).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.payment =d;
          this.paidamount = this.payment.reduce((sum: number, course: any) => 
            sum + Number(course.AmountPaid || 0), 0);   
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}
  printDiv(divId: string): void {
  const printContents = document.getElementById(divId)?.innerHTML;
  if (!printContents) return;

  const originalContents = document.body.innerHTML;

  document.body.innerHTML = printContents;

  window.print();

  document.body.innerHTML = originalContents;

  // Optional: reload page to restore Angular bindings & event listeners
  window.location.reload();
}

DeleteBillItem(id:any){
 this.loader =true;
  this.apiservices.DeleteBillItem(localStorage.getItem("ohlmstoken"),id).subscribe({
      next:(d)=>{
        this.toastr.success("Record Deleted Successfully!");
        this.loader=false;        
          this.getImportinvoiceBill(this.invoiceid);
          this.StudentDetails();
          this.GetAcademicSetup();
          this.PaymentMade();
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}


}
