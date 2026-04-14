import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-student-profile',
  templateUrl: './student-profile.component.html',
  styleUrls: ['./student-profile.component.css']
})
export class StudentProfileComponent {
loader:boolean=false;
passportImage:any;
studentid:any;
class:any;
constructor( private apiservices :TeacherServicesService, private toastr : ToastrService, private route : ActivatedRoute){}

ngOnInit(){
  this.studentid = sessionStorage.getItem("studentusername");
  this.class = sessionStorage.getItem("class");

  this.GetStudentProfile();
  this.GetAcademicSetup();
  this.GetInvoicesBill();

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


info:any=[];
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
        console.log(d)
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


}
