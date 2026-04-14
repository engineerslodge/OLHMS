import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-learning-page',
  templateUrl: './learning-page.component.html',
  styleUrls: ['./learning-page.component.css']
})
export class LearningPageComponent {
loader:boolean=false;
class:any;
names:any="";
constructor( private apiservices :TeacherServicesService, private toastr : ToastrService){}

ngOnInit(){
this.class = sessionStorage.getItem("class");
this.names = localStorage.getItem("studentname");
this.GetCourseListing();
this.GetAcademicSetup();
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


 colors = [
  '#FF6B6B', // Soft Red
  '#FF8E53', // Orange
  '#FFD93D', // Yellow-Gold
  '#6BCB77', // Soft Green
  '#4D96FF', // Sky Blue
  '#29B6F6', // Bright Blue
  '#9575CD', // Soft Purple
  '#BA68C8', // Candy Purple
  '#F06292', // Pink
  '#4DB6AC', // Aqua
  '#AED581', // Light Green
  '#FFC107', // Amber
  '#FF7043', // Coral Orange
  '#FF4081', // Medium Pink
  '#00ACC1', // Teal
  '#7E57C2', // Medium Purple
  '#66BB6A', // Green
  '#FFB74D', // Light Orange
  '#29B6F6', // Light Blue
  '#D81B60'  // Deep Pink
];

usedColors: string[] = [];

getRandomColor(): string {
  // Reset used colors if all colors have been used
  if (this.usedColors.length === this.colors.length) {
    this.usedColors = [];
  }

  let color;
  do {
    color = this.colors[Math.floor(Math.random() * this.colors.length)];
  } while (this.usedColors.includes(color));

  this.usedColors.push(color);
  return color;
}



courseinfo:any=[];
GetCourseInfo() {
  this.loader = true;
  this.apiservices.GetCourseInfo(localStorage.getItem("ohlmstoken"), this.class)
    .subscribe({
      next: (d: any[]) => {
        this.loader = false;
        this.courseinfo = d.map((course, index) => {
          // Assign a color once per course
          return { ...course, color: this.colors[index % this.colors.length] };
        });
      },
      error: (err) => {
        this.loader = false;
        this.apiservices.safeError("Error occurred while fetching courses");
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
        this.infos=d;
        // console.log(d);
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}

Filter(data:any){

if(data === ''){
    this.GetCourseListing();
  }
 const search = data.toLowerCase(); // Normalize the input
  this.course = this.infos.filter((course: any) =>  
    course.courseterm.toLowerCase().includes(search) 
  );
}



onInputChange(data:any){

  if(data === ''){
    this.GetCourseListing();
  }
 const search = data.toLowerCase(); // Normalize the input
  this.course = this.course.filter((course: any) =>  
    course.Topic.toLowerCase().includes(search) 
  );
}


}
