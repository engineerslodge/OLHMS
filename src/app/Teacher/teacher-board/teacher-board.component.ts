import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';
import * as ApexCharts from 'apexcharts';

@Component({
  selector: 'app-teacher-board',
  templateUrl: './teacher-board.component.html',
  styleUrls: ['./teacher-board.component.css']
})
export class TeacherBoardComponent {
loader:boolean =false;
name:any;
email:any;
class:any;
center:any;
days:any;
constructor( private apiservices :TeacherServicesService, private toastr : ToastrService){}

  ngOnInit() {
    this.days = this.getTodayDayName();
    this.name  = localStorage.getItem("teachername");
    this.email = localStorage.getItem("email");
    this.class = localStorage.getItem("assignedclass");
    this.center = localStorage.getItem("center");
    this.GetAcademicSetup();
    this.GetUpcomingSession();
    this.Getannocementdetails();
    this.GetStudentList();
    this.GetCourseListing();
    this.GetCousrses();
  }



gettopics:any=[];
GetCousrses(){
    this.loader =true;
      this.apiservices.GetTitleID( localStorage.getItem("teachername"),localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.gettopics =d;       
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
      }
    }); 
}

student:any=[];
  
GetStudentList(){
  this.loader =true;
  this.apiservices.GetStudentEnrolled(localStorage.getItem("ohlmstoken"),this.center,this.class).subscribe({
      next:(d)=>{
        this.loader=false;
        this.student =d;
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
        console.log(err);
      }
    });
}


getTodayDayName(): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayIndex = new Date().getDay(); // 0 (Sun) to 6 (Sat)
  return days[todayIndex];
}


upcoming :any=[];
GetUpcomingSession(){
this.loader =true;
  this.apiservices.GetUpcomingSession(localStorage.getItem("ohlmstoken"),this.days).subscribe({
      next:(d)=>{
        this.loader=false;
        this.upcoming =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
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


info:any=[];
  
GetAcademicSetup(){
  this.loader =true;
  this.apiservices.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.info =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}

annoucer:any=[];
Getannocementdetails(){
    this.loader =true;
  this.apiservices.Getannocementdetails(localStorage.getItem("ohlmstoken"),this.class,this.center).subscribe({
      next:(d)=>{
        this.loader=false;
        this.annoucer =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}


course:any=[];
infos:any=[];
GetCourseListing(){
 this.loader =true;
  this.apiservices.GetCourseListing(localStorage.getItem("ohlmstoken"),this.class).subscribe({
      next:(d)=>{
        this.loader=false;
        this.course =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}


 loadInstructorChart() {
    const options = {
      series: [{
        name: "Current month",
        data: [0, 10, 40, 43, 40, 25, 35, 25, 40, 30]
      }],
      colors: ['#FF9364'],
      chart: {
        height: 300,
        type: 'area',
        toolbar: { show: false },
        zoom: { enabled: false }
      },
      markers: { size: 3 },
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth', width: 3 },
      legend: {
        position: 'top',
        horizontalAlign: 'right'
      },
      grid: { show: false },
      yaxis: { axisBorder: { show: true } },
      xaxis: {
        categories: ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      }
    };

    const chart = new ApexCharts(document.querySelector('#earnnings_chart'), options);
    chart.render();
  }


}
