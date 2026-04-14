import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-student-timetable',
  templateUrl: './student-timetable.component.html',
  styleUrls: ['./student-timetable.component.css']
})
export class StudentTimetableComponent {
loader:boolean =false;
days:any;
class:any;
center:any;
constructor(private teacherapi:TeacherServicesService, private toastr:ToastrService){}

ngOnInit(){
  this.class=sessionStorage.getItem("class");
  this.center =sessionStorage.getItem("center");
  this.days = this.getTodayDayName();
  this.GetUpcomingSession();
  this.GetTimeTable();
}


getTodayDayName(): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayIndex = new Date().getDay(); // 0 (Sun) to 6 (Sat)
  return days[todayIndex];
}


upcoming :any=[];
GetUpcomingSession(){
this.loader =true;
  this.teacherapi.GetUpcomingSession(localStorage.getItem("ohlmstoken"),this.days).subscribe({
      next:(d)=>{
        this.loader=false;
        this.upcoming =d;
      },
      error:(err)=>{
        this.loader=false;
        this.teacherapi.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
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


 onInputChange2(data: any) {
  if (data === "") {
    this.GetUpcomingSession();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input

  this.upcoming = this.upcoming.filter((course: any) =>  
    course.Subjects.toLowerCase().includes(search) 
  );
}


timetable:any=[];
times:any=[];
GetTimeTable(){
 this.loader =true;
  this.teacherapi.GetTimeTableRecords(localStorage.getItem("ohlmstoken"),this.class,this.center).subscribe({
      next:(d)=>{
        this.loader=false;
        this.timetable =d;
        this.times =d;
      },
      error:(err)=>{
        this.loader=false;
        this.teacherapi.safeError("Erorr Occurred While saving");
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


}
