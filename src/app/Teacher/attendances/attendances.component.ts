import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-attendances',
  templateUrl: './attendances.component.html',
  styleUrls: ['./attendances.component.css']
})
export class AttendancesComponent {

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
        this.GetAttendance();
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

records:any=[];
GetAttendance(){
  this.loader =true;
  this.apiservices.GetAttendance(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.records =d;
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
        console.log(err);
      }
    });
}


AttendanceMark(data:any,Id:any){

  let payload={
    token : localStorage.getItem("ohlmstoken"),
    StudentID : Id,
    Classes : this.class,
    TeachersName : this.name,
    Status :  data
  };

  this.loader =true;
  this.apiservices.AttendanceMark(payload).subscribe({
      next:(d)=>{
        this.loader=false;
        this.toastr.success("Attendance Marked Successfully");
        this.GetAttendance();
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error(err.error.Message);
        console.log(err);
      }
    });
}

}
