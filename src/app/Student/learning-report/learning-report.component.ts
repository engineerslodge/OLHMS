import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { StudentApiServicesService } from 'src/app/Shared/student-api-services.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-learning-report',
  templateUrl: './learning-report.component.html',
  styleUrls: ['./learning-report.component.css']
})
export class LearningReportComponent {
loader:boolean=false;
class:any;
term:any;
session:any;

constructor( private apiservices :TeacherServicesService, private toastr : ToastrService , private studentapi:StudentApiServicesService){}

ngOnInit(){
this.class = sessionStorage.getItem("class");
this.session = sessionStorage.getItem("session");
this.term = sessionStorage.getItem("term");

this.getScoreResult();


}



onInputChange(data:any){
  if(data === ''){
    this.getScoreResult();
  }
 const search = data.toLowerCase(); // Normalize the input
  this.infos = this.infos.filter((course: any) =>  
    course.CourseName.toLowerCase().includes(search) 
  );
}

infos:any=[];
getScoreResult(){
 this.loader =true;
  this.studentapi.getScoreResult(localStorage.getItem("ohlmstoken"),this.session,this.term).subscribe({
      next:(d)=>{
        this.loader=false;
        this.infos=d;
        console.log(d);
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}


}
