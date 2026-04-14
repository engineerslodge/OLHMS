import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-reportcard',
  templateUrl: './reportcard.component.html',
  styleUrls: ['./reportcard.component.css']
})
export class ReportcardComponent {


  loader:boolean =false;
  name:any;
  email:any;
  class:any;
  center:any;
  constructor( private apiservices :TeacherServicesService, private toastr : ToastrService){}
  
    ngOnInit() {
      this.name  = localStorage.getItem("teachername");
      this.email = localStorage.getItem("email");
      this.class = localStorage.getItem("assignedclass");
      this.center = localStorage.getItem("center");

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

smart(){
  sessionStorage.removeItem("smart1");
  sessionStorage.removeItem("smart2");
}

}
