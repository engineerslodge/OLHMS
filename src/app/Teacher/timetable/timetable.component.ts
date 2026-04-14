import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-timetable',
  templateUrl: './timetable.component.html',
  styleUrls: ['./timetable.component.css']
})
export class TimetableComponent {
loader:boolean =false;
loader2:boolean=false;
name:any;
email:any;
class:any;
center:any;
constructor( private apiservices :TeacherServicesService, private toastr : ToastrService){}

ngOnInit(){

this.name  = localStorage.getItem("teachername");
this.email = localStorage.getItem("email");
this.class = localStorage.getItem("assignedclass");
this.center = localStorage.getItem("center");
this.GetSubjects();
this.GetTimeTable();
}


formatTo12Hour(timeString: string): string {
  if (!timeString || !timeString.includes(':')) return '';

  const [hours, minutes] = timeString.split(':').map(Number);

  // Fallback for invalid time
  if (isNaN(hours) || isNaN(minutes)) return '';

  // Create a new date with today's date and the given time
  const date = new Date();
  date.setHours(hours, minutes, 0);

  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  }).format(date);
}


subjects:any=[];
GetSubjects(){
 this.loader =true;
  this.apiservices.GetSubjects(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.subjects =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}

timetable:any=[];
times:any=[];
GetTimeTable(){
 this.loader =true;
  this.apiservices.GetTimeTableRecords(localStorage.getItem("ohlmstoken"),this.class,this.center).subscribe({
      next:(d)=>{
        this.loader=false;
        this.timetable =d;
        this.times =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}

onInputChange(data:any){
 const search = data.toLowerCase(); // Normalize the input
  this.timetable = this.times.filter((course: any) =>  
    course.Day.toLowerCase().includes(search) 
  );
}


 onInputChange2(data: any) {
  if (data === "") {
    this.GetTimeTable();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input

  this.timetable = this.timetable.filter((course: any) =>  
    course.Day.toLowerCase().includes(search) ||  course.Subjects.toLowerCase().includes(search) 
  );
}




RemoveTimeTable(Id:any){
 this.loader =true;
  this.apiservices.DeleteTimeTable(localStorage.getItem("ohlmstoken"),Id).subscribe({
      next:(d)=>{
        this.loader=false;
        this.GetTimeTable();
        this.toastr.success("Deleted Successfully!")
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}


CreateSchedule(days:any, starttime:any, endtime:any,subjects:any,remarks:any){

  if(days === "" || starttime === "" || endtime === "" || subjects === "" || remarks === "")
  {
    this.toastr.error("Please Provide all information!");
      return;
  }

  let payload  ={
    token : localStorage.getItem("ohlmstoken"),
    day : days,
    starttime :  starttime,
    endtime  :  endtime,
    subjects : subjects,
    myclass :  this.class,
    center :  this.center,
    remarks :  remarks
  };

 this.loader2 =true;
  this.apiservices.CreateTimeTable(payload).subscribe({
      next:(d)=>{
        this.loader2=false;
        this.GetTimeTable();
        this.toastr.success("Deleted Successfully!")
      },
      error:(err)=>{
        this.loader2=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}

}
