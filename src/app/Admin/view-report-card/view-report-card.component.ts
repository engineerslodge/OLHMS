import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import * as html2pdf from 'html2pdf.js';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-view-report-card',
  templateUrl: './view-report-card.component.html',
  styleUrls: ['./view-report-card.component.css']
})
export class ViewReportCardComponent {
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
    loader:boolean =false;

    currentPage: number = 1;
    pageSize: number = 50;
    
    constructor( private apiservices :ApiservicesService, private toastr : ToastrService,  private teacherapi :TeacherServicesService, private route : ActivatedRoute){}
      
      ngOnInit() {
        this.name  = localStorage.getItem("teachername");
        this.email = localStorage.getItem("email");
        this.class = localStorage.getItem("assignedclass");
        this.center = localStorage.getItem("center"); 
    
        this.route.queryParamMap.subscribe(params => {
            const id = params.get('Id');  // note: case-sensitive key 'Id'
            const name = params.get('name');
            const classes = params.get('Class');
            if (id) {
              this.studentid =id;
              this.studentname =name;
              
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
            this.terms = this.info[0].SectionName;
            this.sessions = this.info[0].SessionName;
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
      this.teacherapi.UpdateResult(this.studentid,localStorage.getItem("ohlmstoken"),this.sessions,this.terms,this.class).subscribe({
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
      this.teacherapi.GetCurrentScore(localStorage.getItem("ohlmstoken"),this.studentid,this.terms,this.sessions,this.class).subscribe({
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
      this.teacherapi.toBase64(url).subscribe({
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
