import { HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { StudentApiServicesService } from 'src/app/Shared/student-api-services.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-student-board',
  templateUrl: './student-board.component.html',
  styleUrls: ['./student-board.component.css']
})
export class StudentBoardComponent {
loader:boolean=false;
loader2:boolean =false;

name:any;

constructor(private apiservices:ApiservicesService, private api : TeacherServicesService, private teacherapi:TeacherServicesService, private toastr:ToastrService, private studentapi : StudentApiServicesService){}

ngOnInit(){
  this.name  = localStorage.getItem("studentname");
  this.GetAcademicSetup();
  this.GetInfo();
}


Scores:any=[];
GetScore(){
 this.loader =true;
  this.api.GetCurrentScore(localStorage.getItem("ohlmstoken"),this.studentinfo[0]?.StudentUsername,sessionStorage.getItem("term"),sessionStorage.getItem("session"),this.studentinfo[0]?.StudentCurrentClass).subscribe({
      next:(d)=>{
        this.loader=false;
        this.Scores =d;   
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}


  info2:any=[];
  Getannocementdetails(){
  this.loader =true;
  this.apiservices.GetAssignments(localStorage.getItem("ohlmstoken"),this.studentinfo[0].StudentCurrentClass).subscribe({
      next:(d)=>{
        this.loader=false;
        this.info2 =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
  }

studentinfo:any=[];
GetInfo(){
  this.loader =true;
  this.studentapi.GetStudentInfo(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.studentinfo =d;
        sessionStorage.setItem("studentname", this.studentinfo[0].full_name);
        sessionStorage.setItem("studentusername", this.studentinfo[0].StudentUsername);
        sessionStorage.setItem("center", this.studentinfo[0].StudentStudyCenter);
        sessionStorage.setItem("class", this.studentinfo[0].StudentCurrentClass);
        this.Getannocementdetails();
        this.GetScore();

      },
      error:(err)=>{
        this.loader=false;
        this.teacherapi.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}



info:any=[];
  
GetAcademicSetup(){
  this.loader =true;
  this.teacherapi.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.info =d;
        sessionStorage.setItem("term", this.info[0].SectionName);
        sessionStorage.setItem("session", this.info[0].SessionName);
        sessionStorage.setItem("session", this.info[0].SessionName);

      },
      error:(err)=>{
        this.loader=false;
        this.teacherapi.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}

info3:any=[];
Gets(){
  this.loader =true;
  this.apiservices.GetSubmission(localStorage.getItem("ohlmstoken"),this.studentinfo[0].StudentUsername, this.datas.AssignmentTitle).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.info3 =d;
      
      },
      error:(err)=>{
        this.loader=false;
        this.teacherapi.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}


datas:any=[];

look(data:any){
  this.datas=data;
  this.Gets();
}



selectedFile: any | undefined;
imageurl:any;

onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
}


url:any ='';
Upload(){

    if(this.selectedFile) 
    {
    this.loader2=true;
    const formData2 = new FormData();
    formData2.append('image', this.selectedFile);           
    this.apiservices.SaveVideo(formData2).subscribe({
      next: (event: any) => {
        if (event.type === HttpEventType.UploadProgress) {
          // Calculate and update the upload progress percentage
          const progress = Math.round((100 * event.loaded) / event.total);
          console.log(`Upload progress: ${progress}%`);
          this.loader2=false;
          // Update your progress bar or any UI element accordingly
        } else if (event.type === HttpEventType.Response) {
          this.imageurl = event.body; 
          
           let payload ={
                      token : localStorage.getItem("ohlmstoken"),
                      AssignmentTitle : this.datas.AssignmentTitle,
                      StudentName :  this.name ,
                      StudentID : this.studentinfo[0].StudentUsername,
                      FileUpload : this.imageurl
          }  
              this.loader2=true;
              this.apiservices.Submission(payload).subscribe({
                  next:(d)=>{
                        this.loader2=false;
                        this.Getannocementdetails();
                        this.Gets();
                        this.toastr.success("Action Completed!");           
                  },
                  error:(err)=>{
                          this.loader2=false;
                          this.apiservices.safeError(err.error.Message);
                          this.apiservices.safeError("Erorr Occurred While Completing Data Records!");
                }     
              });
            }
            },
      error:(err:any)=>{
        this.loader2 =false;
        console.log(err);
                                  this.apiservices.safeError(err.error.Message);

      }});
    }

  
  else{
    this.toastr.error("Upload a File");
    
  }

}


}
