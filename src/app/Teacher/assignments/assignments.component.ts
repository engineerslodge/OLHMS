import { HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-assignments',
  templateUrl: './assignments.component.html',
  styleUrls: ['./assignments.component.css']
})
export class AssignmentsComponent {

loader:boolean =false;
loader2:boolean =false;
name:any;
email:any;
class:any;
center:any;
infodata:any=[];

constructor( private apiservices :ApiservicesService, private toastr : ToastrService){}

  ngOnInit() {
    this.name  = localStorage.getItem("teachername");
    this.email = localStorage.getItem("email");
    this.class = localStorage.getItem("assignedclass");
    this.center = localStorage.getItem("center");      
    this.Getannocementdetails();
  }


  info:any=[];
  Getannocementdetails(){
  this.loader =true;
  this.apiservices.GetAssignments(localStorage.getItem("ohlmstoken"),this.class).subscribe({
      next:(d)=>{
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


selectedFile: any | undefined;
imageurl:any;

onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
}



url:any ='';
Upload(title:any,expires:any,instruction:any){

    if(title === "" && expires === "" && instruction === ""){
      this.toastr.error("Please Input all Informations");
      return;
    }
   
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
                      AssignmentTitle : title,
                      Description :  expires ,
                      Instructions : instruction,
                      Class: this.class,
                      FileUpload : this.imageurl
          }  
              this.loader2=true;
              this.apiservices.CreateAssignment(payload).subscribe({
                  next:(d)=>{
                        this.loader2=false;
                        this.Getannocementdetails();
                        this.toastr.success("Action Completed!");           
                  },
                  error:(err)=>{
                          this.loader2=false;
                          this.apiservices.safeError("Erorr Occurred While Completing Data Records!");
                }
              });
            }
            },
      error:(err:any)=>{
        this.loader2 =false;
        console.log(err);
      }});
    }
}




