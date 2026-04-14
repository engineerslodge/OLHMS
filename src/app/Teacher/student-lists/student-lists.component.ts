import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-student-lists',
  templateUrl: './student-lists.component.html',
  styleUrls: ['./student-lists.component.css']
})
export class StudentListsComponent {

  loader:boolean =false;
  loader2:boolean=false;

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
      // this.Getannocementdetails();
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


studentid:any;
getid(data:any){
this.studentid=data;
this.Getannocementdetails();
}

 url:any ='';
CreateAnnouncement(title:any,expires:any,content:any){

    if(title === "" && expires === "" ){
      this.toastr.error("Please Input all Informations");
      return;
    }

      let payload ={
      token : localStorage.getItem("ohlmstoken"),
      Title : title,
      Content :  content,
      MessageTo : this.studentid,
      ExpiresDate : expires,
      SchoolType: this.center,
      Attachments : ''
    }  
    this.loader2=true;
    this.apiservices.CreateAnnouncement(payload).subscribe({
        next:(d)=>{
                this.loader2=false;
              //  this.Getannocementdetails();
               this.toastr.success("Action Completed!");           
        },
        error:(err)=>{
                this.loader2=false;
                this.apiservices.safeError("Erorr Occurred While Completing Data Records!");
       }
    });
}
 
annoucer:any=[];
Getannocementdetails(){
    this.loader =true;
  this.apiservices.GetPersonalMessage(localStorage.getItem("ohlmstoken"),this.studentid).subscribe({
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

  


}
