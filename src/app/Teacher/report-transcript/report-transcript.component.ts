import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-report-transcript',
  templateUrl: './report-transcript.component.html',
  styleUrls: ['./report-transcript.component.css']
})
export class ReportTranscriptComponent {
  loader:boolean =false;
  name:any;
  email:any;
  class:any;
  center:any;
  constructor( private apiservices :TeacherServicesService, private apiurl: ApiservicesService,  private toastr : ToastrService){}
  
    ngOnInit() {
      this.name  = localStorage.getItem("teachername");
      this.email = localStorage.getItem("email");
      this.class = localStorage.getItem("assignedclass");
      this.center = localStorage.getItem("center");
      this.GetAcademicSetup();
      this.GetStudentList();
    }
    

  info:any=[];
  
GetStudentList(){
  this.loader =true;
  this.apiservices.GetStudentEnrolled(localStorage.getItem("ohlmstoken"),this.center,this.class).subscribe({
      next:(d)=>{
        this.loader=false;
        this.info =d;
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
        console.log(err);
      }
    });
}


 onInputChange2(data: any) {
  if (data === "") {
    this.GetStudentList();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input
  this.info = this.info.filter((course: any) =>  
    course.full_name.toLowerCase().includes(search)  || course.StudentUsername.toLowerCase().includes(search)
  );
}

data1:any;
data2:any;
data3:any;
smart(studentid:any, fullname:any){
this.data1 = studentid;
this.data2 = fullname;
}

Letsgo(term:any,years:any){
  sessionStorage.setItem("smart1", term);
  sessionStorage.setItem("smart2", years);
  window.location.href = `/ShowReport?Id=${this.data1}&name=${this.data2}&Class=${this.class}`;
} 

year:any=[];
  
GetAcademicSetup(){
  this.loader =true;
  this.apiurl.GetYear(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.year =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}


}

