import { Component } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-cbtexam',
  templateUrl: './cbtexam.component.html',
  styleUrls: ['./cbtexam.component.css']
})
export class CBTEXamComponent {
loader:boolean=false;
class:any;
names:any;
constructor( private apiservices :TeacherServicesService, private toastr : ToastrService){}

ngOnInit(){
this.class = sessionStorage.getItem("class");
this.GetCourseListing();
this.names= localStorage.getItem("studentname");
}


course:any=[];
infos:any=[];
GetCourseListing(){
 this.loader =true;
  this.apiservices.GetCBT(this.class,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.course =d;  
        this.FilterMe();
        console.log(this.course)
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
      }
  });
}

 FilterMe() {
  this.course = this.course.filter((course: any) =>  
    course.Questions.toLowerCase().includes('exam')
  );
}


}
