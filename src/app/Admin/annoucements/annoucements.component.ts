import { HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { EditorConfig, ST_BUTTONS } from 'ngx-simple-text-editor';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-annoucements',
  templateUrl: './annoucements.component.html',
  styleUrls: ['./annoucements.component.css']
})
export class AnnoucementsComponent {
loader:boolean=false;
loader2:boolean=false;
  name :any;
  email:any;
  currentPage: number = 1;
  pageSize: number = 50;

  html : String = '';
  editorContent : string =''; 
  safeEditorContent: SafeHtml ='';

  config: EditorConfig = {
    placeholder: 'Type something...',
    buttons: ST_BUTTONS,
  };

  constructor( private apiservices :ApiservicesService, private toastr : ToastrService){}
   
  ngOnInit() {
  console.log("ngOnInit running...");
  this.name  = localStorage.getItem("adminname");
  this.email = localStorage.getItem("email");

  this.GetAllAnnouncements();
  }

info:any=[];
infodata:any=[];


log:any=[];
look(data:any){
this.log=data;
}

GetAllAnnouncements(){
        this.loader=true;
        this.apiservices.GetAllAnnouncements(localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.info=d;
                this.infodata =d;
                this.loader=false;              
        },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                console.log(err);
              }
          });
  }


DeleteAnnouncement(id:any){
  this.loader=true;
        this.apiservices.DeleteAnnouncement(id,localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.info=d;
                this.loader=false;
               this.GetAllAnnouncements();
        },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                console.log(err);
              }
      });
  }

 onInputChange2(data: any) {
  if (data === "") {
    this.GetAllAnnouncements();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input

  this.info = this.infodata.filter((course: any) =>  
    course.Title.toLowerCase().includes(search)
  );
}


  topaz(data: any) {
  this.info = this.infodata.filter((course: any) =>    
    course.SchoolType?.toLowerCase().includes(data.toLowerCase())
  );
}


onInputChange(){    
    this.info = this.infodata.filter((course: any) =>  // Explicitly declare the type here
        course.SchoolType.toLowerCase().includes('all')); 
}


 get totalItems(): number {
    return this.info.length;
  }
  
  onPageChange(page: number): void {
    this.currentPage = page;
  }

  selectedFile: any | undefined;
  imageurl:any;

onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
}


 url:any ='';
  CreateAnnouncement(title:any,msgto:any,expires:any,type:any){

    if(title === "" && msgto === "" && expires === "" && type === ""){
      this.toastr.error("Please Input all Informations");
      return;
    }
    if (!this.selectedFile) {
      let payload ={
      token : localStorage.getItem("ohlmstoken"),
      Title : title,
      Content :  this.editorContent,
      MessageTo : msgto,
      ExpiresDate : expires,
      SchoolType: type,
      Attachments : ''
    }  
    this.loader2=true;
    this.apiservices.CreateAnnouncement(payload).subscribe({
        next:(d)=>{
                this.loader2=false;
               this.GetAllAnnouncements();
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
                      MessageTo : msgto,
                      ExpiresDate : expires,
                      SchoolType: type,
                      Attachments : this.imageurl
          }  
            this.loader2=true;
            this.apiservices.CreateAnnouncement(payload).subscribe({
                next:(d)=>{
                        this.loader2=false;
                      this.GetAllAnnouncements();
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



}
