import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import * as html2pdf from 'html2pdf.js';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-student-view',
  templateUrl: './student-view.component.html',
  styleUrls: ['./student-view.component.css']
})
export class StudentViewComponent {
loader:boolean=false;
info:any=[];
name:any;
email:any;
class:any;
center:any;
studentid:any;
@ViewChild('printSection', { static: false }) printSection!: ElementRef;

constructor( private apiservices :TeacherServicesService, private toastr : ToastrService, private route : ActivatedRoute){}

  ngOnInit() {
    this.name  = localStorage.getItem("teachername");
    this.email = localStorage.getItem("email");
    this.class = localStorage.getItem("assignedclass");
    this.center = localStorage.getItem("center"); 

    this.route.queryParamMap.subscribe(params => {
        const id = params.get('Details');  // note: case-sensitive key 'Id'
        const name = params.get('name');
        const classes = params.get('Class');
        if (id) {
          this.studentid =id;
        }

      });
  
      this.GetStudentProfile();
      this.GetAcademicSetup();
      this.GetInvoicesBill();

  }

GetStudentProfile(){
 this.loader =true;
  this.apiservices.GetStudentProfile(this.studentid,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.info =d[0];   
        this.tobase64(this.info.passport_url)
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
      }
  });
}
info2:any=[];
GetAcademicSetup(){
  this.loader =true;
  this.apiservices.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.info2 =d;
        let terms = this.info2[0].SectionName;
        let sessions = this.info2[0].SessionName;
        this.GetLearningActivity(terms,sessions);
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        //.log(err);
      }
    });
}

infos:any=[];
GetLearningActivity(term:any,session:any){
 this.loader =true;
  this.apiservices.GetLearningActivity(this.studentid,localStorage.getItem("ohlmstoken"),this.class,term,session).subscribe({
      next:(d)=>{
        this.loader=false;
        this.infos =d;  
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
      }
  });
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


passportImage: any = '';  // This will hold the base64 string


downloadPDF(): void {
    const element = this.printSection.nativeElement;
    const options = {
      margin: [0.6, 0.5, 0.5, 0.5],
      filename: 'student-profile.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

   html2pdf().set(options).from(element).save();
}


tobase64(url:any){
 this.loader =true;
  this.apiservices.toBase64(url).subscribe({
      next:(d)=>{
        this.loader=false;
        this.passportImage =d;  
        //.log(d); 
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        //.log(err);
      }
  });
}


}
