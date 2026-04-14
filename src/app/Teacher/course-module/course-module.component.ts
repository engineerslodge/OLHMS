import { HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { EditorConfig, ST_BUTTONS } from 'ngx-simple-text-editor';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-course-module',
  templateUrl: './course-module.component.html',
  styleUrls: ['./course-module.component.css']
})
export class CourseModuleComponent {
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

    this.GetSubjects();
    this.GetCourseListing();
    this.GetCourseInfo();
  }
  
subjects:any=[];
GetSubjects(){
 this.loader =true;
  this.apiservices.GetSubjects(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.subjects =d;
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
PostCourse(subject:any,topic:any,type:any){

    if(subject === "" && topic === "" ){
      this.toastr.error("Please Input all Informations");
      return;
    }

    if (this.selectedFile) {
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
                      Subject : subject,
                      Topic :  topic,
                      Type : type,
                      description : this.editorContent,
                      imageurl: this.imageurl,
                      Class : this.class
              }  
            this.loader2=true;
            this.apiservices.PostCourse(payload).subscribe({
                next:(d)=>{
                        this.loader2=false;
                        this.toastr.success("Action Completed!");      
                       this.GetCourseListing();
                       this.GetCourseInfo();
     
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

courseinfo:any=[];
GetCourseInfo(){
 this.loader =true;
  this.apiservices.GetCourseInfo(localStorage.getItem("ohlmstoken"),this.class).subscribe({
      next:(d)=>{
        this.loader=false;
        this.courseinfo =d;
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
        this.infos=d;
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
    this.GetCourseListing();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input
  this.course = this.course.filter((course: any) =>  
    course.Topic.toLowerCase().includes(search)  || course.Subject.toLowerCase().includes(search)
  );
}

onCourseClick(itm: string) {
  const keyword = itm.toLowerCase();
  this.course = this.infos.filter((course: any) =>
    course.Subject.toLowerCase().includes(keyword)
  );
}


deletion:any;

dele(id:any){
this.deletion =id;
}


DeleteCourse(){
 this.loader2 =true;
  this.apiservices.DeleteCourse(this.deletion,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader2=false;
        this.GetCourseListing();
        this.toastr.success("Action Completed !")
      },
      error:(err)=>{
        this.loader2=false;
        this.toastr.error("Erorr Occurred While Deleting!");
        console.log(err);
      }
  });
}



}
