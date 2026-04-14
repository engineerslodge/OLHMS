import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import * as html2pdf from 'html2pdf.js';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-view-cards',
  templateUrl: './view-cards.component.html',
  styleUrls: ['./view-cards.component.css']
})
export class ViewCardsComponent {
loader:boolean=false;
// Import html2pdf
@ViewChild('printSection', { static: false }) printSection!: ElementRef;

loader2:boolean =false;
name:any;
email:any;
class:any;
center:any;
infodata:any=[];

studentid:any;
studentname:any;
terms:any;
sessions:any;

constructor( private apiservices :TeacherServicesService, private toastr : ToastrService, private route : ActivatedRoute){}

  ngOnInit() {
    this.name  = localStorage.getItem("studentname");
    // this.email = localStorage.getItem("studentusername");
    // this.class = localStorage.getItem("class");
    // this.center = localStorage.getItem("center"); 

    this.route.queryParamMap.subscribe(params => {
        const id = params.get('id');  // note: case-sensitive key 'Id'
        const name = params.get('name');
        const classes = params.get('Class');
        if (id) {
          this.studentid =id;
          this.studentname =name;
          this.class = classes;
        }

      });

    this.GetAcademicSetup();   
}

  info:any=[];
  
GetAcademicSetup(){
  this.loader =true;
  this.apiservices.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.info =d;
        this.terms = sessionStorage.getItem("smart1");
        this.sessions = sessionStorage.getItem("smart2");
        this.GetScore();
        this.UpdateInfo();
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        //.log(err);
      }
    });
}

updates:any=[];
UpdateInfo(){
  this.loader =true;
  this.apiservices.UpdateResult(this.studentid,localStorage.getItem("ohlmstoken"),sessionStorage.getItem("smart2"),sessionStorage.getItem("smart1"),this.class).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.updates =d;     
        this.tobase64(this.updates[0].passport_url);         
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        //.log(err);
      }
    });
}


Scores:any=[];
GetScore(){
 this.loader =true;
  this.apiservices.GetCurrentScore(localStorage.getItem("ohlmstoken"),this.studentid,sessionStorage.getItem("smart1"),sessionStorage.getItem("smart2"),this.class).subscribe({
      next:(d)=>{
        this.loader=false;
        this.Scores =d;   
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        //.log(err);
      }
  });
}

passportImage: any = '';  // This will hold the base64 string


downloadPDF(): void {
    const element = this.printSection.nativeElement;
    const options = {
      margin: [0.0, 0.5, 0.5, 0.5],
      filename: 'student-report.pdf',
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



// Inside your component.ts file
getTotalAttendance(): number {
  const present = Number(this.updates?.[0]?.PresentTimes || 0);
  const absent = Number(this.updates?.[0]?.AbsentTimes || 0);
  return present + absent;
}


}
