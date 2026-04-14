import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-invoicing',
  templateUrl: './invoicing.component.html',
  styleUrls: ['./invoicing.component.css']
})
export class InvoicingComponent {
loader:boolean=false;
studentid:any;
class:any;
constructor(private adminapi:ApiservicesService,  private apiservices :TeacherServicesService, private toastr : ToastrService, private route : ActivatedRoute){}

ngOnInit(){
  this.studentid = sessionStorage.getItem("studentusername");
  this.class = sessionStorage.getItem("class");

  this.GetInvoicesBill();

}


bills:any=[];
GetInvoicesBill(){
 this.loader =true;
  this.apiservices.GetInvoicesBill(this.studentid,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.bills =d;  
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
      }
  });
}

totalpay:any;
billitem:any=[];
getImportinvoiceBill(id:any){
 this.loader =true;
  this.adminapi.getImportinvoiceBill(localStorage.getItem("ohlmstoken"),id).subscribe({
      next:(d)=>{
        this.loader=false;
        this.billitem =d;  
          this.totalpay = this.billitem.reduce((sum: number, course: any) => 
            sum + Number(course.Amount || 0), 0);   
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
      }
  });
}


getdata(data:any){
  this.getImportinvoiceBill(data);
}



}
