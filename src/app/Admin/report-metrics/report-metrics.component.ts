import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-report-metrics',
  templateUrl: './report-metrics.component.html',
  styleUrls: ['./report-metrics.component.css']
})
export class ReportMetricsComponent {
loader:boolean=false;
class:any;
name:any;
email:any;
constructor( private apiservices :TeacherServicesService, private toastr : ToastrService){}

ngOnInit(){
this.class ="";
this.name  =localStorage.getItem("adminname");
this.email = localStorage.getItem("email");
this.GetStudentGrade();
}


info:any=[];
GetStudentGrade(){
 this.loader =true;
  this.apiservices.GetStudentGrade(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.info =d;  
        console.log(d);
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
      }
  });
}


 onInputChange2(data: any) {
  if (data === "") {
    this.GetStudentGrade();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input

  this.info = this.info.filter((course: any) =>  
    course.full_name.toLowerCase().includes(search) 
  );
}


info2:any;
find(id:any){
  this.loader =true;
  this.apiservices.PersonalizedInsights(localStorage.getItem("ohlmstoken"),id).subscribe({
      next:(d)=>{
        this.loader=false;
        this.info2 =d;  
        // console.log(d);
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
      }
  });
}

}
