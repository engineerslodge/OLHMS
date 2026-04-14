import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as html2pdf from 'html2pdf.js';
import { ToastrService } from 'ngx-toastr';
import { StudentApiServicesService } from 'src/app/Shared/student-api-services.service';

@Component({
  selector: 'app-vieworders',
  templateUrl: './vieworders.component.html',
  styleUrls: ['./vieworders.component.css']
})
export class ViewordersComponent {


  loader:boolean=false;
  loader2:boolean =false;
  name2:any;
  
  @ViewChild('printSection', { static: false }) printSection!: ElementRef;
  
  constructor(private route: ActivatedRoute, private router: Router, private toastr:ToastrService, private apiservice: StudentApiServicesService) { }
  
  info2:any=[];
  paymentref:any;
  ngOnInit(){
    
    this.route.queryParams.subscribe(params => {
            const ref = params['ref'];
            const refs = params['name'];
            this.paymentref = ref;        
            this.name2 =refs;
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

