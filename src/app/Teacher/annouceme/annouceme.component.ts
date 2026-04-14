import { HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { EditorConfig, ST_BUTTONS } from 'ngx-simple-text-editor';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-annouceme',
  templateUrl: './annouceme.component.html',
  styleUrls: ['./annouceme.component.css']
})
export class AnnoucemeComponent {
loader:boolean =false;
loader2:boolean =false;
name:any;
email:any;
class:any;
center:any;
infodata:any=[];

  html : String = '';
  editorContent : string =''; 
  safeEditorContent: SafeHtml ='';

  config: EditorConfig = {
    placeholder: 'Type something...',
    buttons: ST_BUTTONS,
  };
  
constructor( private apiservices :TeacherServicesService, private toastr : ToastrService){}

  ngOnInit() {
    this.name  = localStorage.getItem("teachername");
    this.email = localStorage.getItem("email");
    this.class = localStorage.getItem("assignedclass");
    this.center = localStorage.getItem("center");      
    this.Getannocementdetails();
  }
  

selectedFile: any | undefined;
imageurl:any;

onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
}


 url:any ='';
CreateAnnouncement(title:any,expires:any){

    if(title === "" && expires === "" ){
      this.toastr.error("Please Input all Informations");
      return;
    }
    if (!this.selectedFile) {
      let payload ={
      token : localStorage.getItem("ohlmstoken"),
      Title : title,
      Content :  this.editorContent,
      MessageTo : this.class,
      ExpiresDate : expires,
      SchoolType: this.center,
      Attachments : ''
    }  
    this.loader2=true;
    this.apiservices.CreateAnnouncement(payload).subscribe({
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
  else{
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
                      Title : title,
                      Content :  this.editorContent,
                      MessageTo : this.class,
                      ExpiresDate : expires,
                      SchoolType: this.center,
                      Attachments : this.imageurl
          }  
              this.loader2=true;
              this.apiservices.CreateAnnouncement(payload).subscribe({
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

del(id:any){
   this.loader=true;
        this.apiservices.DeleteAnnouncement(id,localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.loader=false;
               this.Getannocementdetails();
               this.toastr.success("Deleted Successfully!");
        },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                console.log(err);
           }
      });
}

}
