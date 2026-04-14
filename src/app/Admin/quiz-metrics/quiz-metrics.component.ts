import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-quiz-metrics',
  templateUrl: './quiz-metrics.component.html',
  styleUrls: ['./quiz-metrics.component.css']
})
export class QuizMetricsComponent {
loader:boolean=false;
class:any;
name:any;
email:any;
constructor( private apiservices :TeacherServicesService, private toastr : ToastrService){}

ngOnInit(){
this.class ="";
this.name  =localStorage.getItem("adminname");
this.email = localStorage.getItem("email");
this.GetSubjectMetrics();
this.GetStudentMetrics();
}



info:any=[];
GetSubjectMetrics(){
 this.loader =true;
  this.apiservices.GetSubjectMetricsQuiz(localStorage.getItem("ohlmstoken")).subscribe({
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

info2:any=[];
GetStudentMetrics(){
 this.loader =true;
  this.apiservices.GetStudentMetricsQuiz(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.info2  =d;  
        console.log(d);
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
      }
  });
}

getClampedWidth(score: number): number {
  return Math.min(score * 100, 100);
}


 onInputChange2(data: any) {
  if (data === "") {
    this.GetStudentMetrics();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input

  this.info2 = this.info2.filter((course: any) =>  
    course.StudentName.toLowerCase().includes(search) 
  );
}

}
