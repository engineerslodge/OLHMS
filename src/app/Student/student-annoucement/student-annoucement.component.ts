import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-student-annoucement',
  templateUrl: './student-annoucement.component.html',
  styleUrls: ['./student-annoucement.component.css']
})
export class StudentAnnoucementComponent {
loader:boolean =false;
days:any;
class:any;
center:any;
constructor(private teacherapi:TeacherServicesService, private toastr:ToastrService){}

ngOnInit(){
  this.class=sessionStorage.getItem("class");
  this.center =sessionStorage.getItem("center");
  this.Getannocementdetails();
}

annoucer:any=[];
Getannocementdetails(){
    this.loader =true;
  this.teacherapi.Getannocementdetails(localStorage.getItem("ohlmstoken"),this.class,this.center).subscribe({
      next:(d)=>{
        this.loader=false;
        this.annoucer =d;
      },
      error:(err)=>{
        this.loader=false;
        this.teacherapi.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}


}
