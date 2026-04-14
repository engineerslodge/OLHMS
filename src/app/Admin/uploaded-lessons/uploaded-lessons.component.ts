import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-uploaded-lessons',
  templateUrl: './uploaded-lessons.component.html',
  styleUrls: ['./uploaded-lessons.component.css']
})
export class UploadedLessonsComponent {
loader:boolean=false;
class:any;
name:any;
email:any;
constructor( private apiservices :TeacherServicesService, private toastr : ToastrService){}

ngOnInit(){
this.class ="";
this.name  =localStorage.getItem("adminname");
this.email = localStorage.getItem("email");
this.GetCourseListing();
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
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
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

