import { Component } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { EditorConfig, ST_BUTTONS } from 'ngx-simple-text-editor';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-school-bills',
  templateUrl: './school-bills.component.html',
  styleUrls: ['./school-bills.component.css']
})
export class SchoolBillsComponent {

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
  
    constructor( private apiservices :ApiservicesService, private toastr : ToastrService){}
     
    info:any=[];
    infodata:any=[];
    
    totalpay:any ='0';
    totalamt:any='0';
    totalbalance :any='0';

  ngOnInit() {
  this.name  = localStorage.getItem("adminname");
  this.email = localStorage.getItem("email");

  this.GetTopInvoices();
  this.GetAllClasses();
  this.GetTopInvoicesBills();
  this.GetAllStudents();
  this.GetSessionData();
  this.GetAcademicSetup();
  }

info2:any=[];
  GetAcademicSetup(){
  this.loader =true;
  this.apiservices.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.info2 =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}

  GetAllStudents(){
        this.loader=true;
        this.apiservices.GetAllStudents(localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.info=d;
                this.loader=false;
        },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                console.log(err);
              }
          });
  }

   get totalItems(): number {
    return this.bills.length;
  }
  
  onPageChange(page: number): void {
    this.currentPage = page;
  }


  yeardata:any=[];
GetSessionData(){
  this.loader=true;
 this.apiservices.GetYear(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.yeardata=d;   
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });
}
 
 bills:any=[];
GetTopInvoices(){
  this.loader=true;
 this.apiservices.GetTopInvoices(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.bills=d;   
        this.infodata =d;
         console.log(d)
        this.totalpay = this.bills.reduce((sum: number, course: any) => 
            sum + Number(course.TotalPayment || 0), 0);

          this.totalamt = this.bills.reduce((sum: number, course: any) => 
            sum + Number(course.PaidAmount || 0), 0);

          this.totalbalance = this.bills.reduce((sum: number, course: any) => 
            sum + Number(course.Balanceamount || 0), 0);  
        
        },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });
}


 items:any=[];
 itemsinfo:any=[];
GetTopInvoicesBills(){
  this.loader=true;
 this.apiservices.GetPostBillItems(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.items=d;   
        this.itemsinfo =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });
}

 onInputChange2(data: any) {
  if (data === "") {
    this.GetTopInvoices();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input

  this.bills = this.bills.filter((course: any) =>  
    course.StudentName.toLowerCase().includes(search)
  );
}


  topaz(data: any) {
  this.bills = this.infodata.filter((course: any) =>    
    course.SchoolType?.toLowerCase().includes(data.toLowerCase())
  );

  this.totalpay = this.bills.reduce((sum:any, course:any) => sum + (course.TotalPayment || 0), 0);
  this.totalamt = this.bills.reduce((sum:any, course:any) => sum + (course.PaidAmount || 0), 0);
  this.totalbalance = this.bills.reduce((sum:any, course:any) => sum + (course.Balanceamount || 0), 0);


}


CreateInvoice(Id:any,term:any,year:any,type:any){
  if(Id==="" && term === "" && year === "" && type === ""){
    this.toastr.warning("Please Fill Neccessary setup to create an invoice!");
    return;
  }

  let payload = {
    token : localStorage.getItem("ohlmstoken"),
    InvoiceNo : '',
    StudentId : Id,
    StudentName: '',
    SchoolTerm :  term,
    SchoolYear : year,
    SchoolType : type,
    CreatedBy:this.name
  }
  this.loader2=true;
      this.apiservices.CreateInvoice(payload).subscribe({
      next:(d)=>{
        this.loader2=false;
        this.toastr.success("A New Invoice Created Successfully!")
        this.GetTopInvoices();

      },
      error:(err)=>{
        this.loader2=false;
        this.apiservices.safeError("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });
}

CreateInvoiceBill(billclass:any,billtype:any,billitem:any,billamount:any){
  if(billclass==="" && billitem === "" && billamount === "" && billtype === ""){
    this.toastr.warning("Please Fill Neccessary setup to create an invoice!");
    return;
  }

  let payload = {
    token : localStorage.getItem("ohlmstoken"),
    BillName : billitem,
    BillAmt : billamount,
    Classes :  billclass,
    SchoolType : billtype,
    CreatedBy:this.name
  }
  this.loader2=true;
      this.apiservices.PostBillItems(payload).subscribe({
      next:(d)=>{
        this.loader2=false;
        this.toastr.success("A New Bill Created Successfully!")
        this.GetTopInvoicesBills();
      },
      error:(err)=>{
        this.loader2=false;
        this.apiservices.safeError("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });
}

class:any=[];

GetAllClasses(){
  this.loader=true;
      this.apiservices.GetAllClasses(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.class =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While Fetching Class Data!");
        console.log(err);
      }
  });
}


DeleteInvoices(id:any){
      this.loader=true;
      this.apiservices.DeleteInvoices(id,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.toastr.success("Invoice Deleted Successfully!")
        this.GetTopInvoices();
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });
}


DeleteBillItems(id:any){
      this.loader2=true;
      this.apiservices.DeleteBillItems(id,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader2=false;
        this.toastr.success("Invoice Deleted Successfully!")
        this.GetTopInvoicesBills();
      },
      error:(err)=>{
        this.loader2=false;
        this.apiservices.safeError("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });
}

onInputChange3(data:any){
   if (data === "") {
    this.GetTopInvoicesBills();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input

 this.items = this.items.filter((course: any) =>
  course.Class?.toLowerCase().includes(search)
);

}


topaz2(data: any) {
  this.items = this.itemsinfo.filter((course: any) =>    
    course.SchoolType?.toLowerCase().includes(data.toLowerCase())
  );
}


}
