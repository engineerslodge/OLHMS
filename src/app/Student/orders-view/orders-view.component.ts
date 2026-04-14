import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { StudentApiServicesService } from 'src/app/Shared/student-api-services.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';
import * as html2pdf from 'html2pdf.js';

@Component({
  selector: 'app-orders-view',
  templateUrl: './orders-view.component.html',
  styleUrls: ['./orders-view.component.css']
})
export class OrdersViewComponent {


  loader:boolean=false;
  loader2:boolean =false;
  name:any;
  
  @ViewChild('printSection', { static: false }) printSection!: ElementRef;
  
  constructor(private route: ActivatedRoute, private router: Router, private toastr:ToastrService, private apiservice: StudentApiServicesService) { }
  
  info2:any=[];
  paymentref:any;
  ngOnInit(){
    this.name  = localStorage.getItem("studentname");

    this.route.queryParams.subscribe(params => {
            const ref = params['ref'];
            this.paymentref = ref;        
            // Check if the payment reference is NOT null, undefined, or empty
            if (this.paymentref && this.paymentref.trim() !== '') {
                  this.GetTrans(this.paymentref);
            }
    });
  }
  
  totalpay:any;
  GetTrans(Id:any){
   this.loader =true;
    this.apiservice.GetTrans2(localStorage.getItem("ohlmstoken"),Id).subscribe({
        next:(d)=>{
          this.loader=false;
          this.info2 =d;
            this.totalpay = this.info2.reduce((sum: number, course: any) => 
            sum + Number(course.ProductValue || 0), 0);   
        },
        error:(err)=>{
          this.loader=false;
          this.apiservice.safeError("Erorr Occurred While saving");
          console.log(err);
        }
      });
  }
  
  downloadPDF(): void {
      const element = this.printSection.nativeElement;
      const options = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: 'pay-report.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      };
  
     html2pdf().set(options).from(element).save();
  }
  
  
  
}
