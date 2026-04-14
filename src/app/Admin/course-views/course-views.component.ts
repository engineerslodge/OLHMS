import { Component } from '@angular/core';
import { SafeHtml, DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { EditorConfig, ST_BUTTONS } from 'ngx-simple-text-editor';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-course-views',
  templateUrl: './course-views.component.html',
  styleUrls: ['./course-views.component.css']
})
export class CourseViewsComponent {

  loader:boolean =false;
    loader2:boolean =false;
    name:any;
    email:any;
    class:any;
    center:any;
    userId:any;
  
    html : String = '';
      editorContent : string =''; 
      safeEditorContent: SafeHtml ='';
    
      config: EditorConfig = {
        placeholder: 'Type something...',
        buttons: ST_BUTTONS,
      };
      
      params:any;
    constructor(private sanitizer: DomSanitizer, private apiservices :TeacherServicesService, private toastr : ToastrService, private route : ActivatedRoute){}
  
      ngOnInit() {
        this.name  = localStorage.getItem("studentname");
        this.email = localStorage.getItem("email");
        this.class = localStorage.getItem("class");
        this.center = localStorage.getItem("center");
        this.GetAcademicSetup();
        this.route.queryParamMap.subscribe(params => {
          const id = params.get('Id');  // note: case-sensitive key 'Id'
          
          if (id) {
            this.params =id;
            this.GetCourseDetails(id);
            this.GetCurriculum();
            this.GetQuizInfo();
          }
        });
  
      
  }
  
  infow:any=[];
  
GetAcademicSetup(){
  this.loader =true;
  this.apiservices.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.infow =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}

  
    info:any=[];
  
  GetCourseDetails(id:any){
        this.loader =true;
        this.apiservices.GetCourseDetails(localStorage.getItem("ohlmstoken"),id, this.infow[0].SectionName).subscribe({
        next:(d)=>{
          this.loader=false;
          this.info =d;
        },
        error:(err)=>{
          this.loader=false;
          this.toastr.error("Erorr Occurred While saving");
        }
      }); 
    }
  
  
    curriculum:any=[];
  docsInfo:any=[];
  GetCurriculum(){
      this.loader =true;
        this.apiservices.GetCurriculum(this.params ,localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
          this.loader=false;
          this.curriculum =d;
          this.DocFilter("Notes");
          this.VideoFilter("Video");
          this.AudioFilter("Audio");
          this.ImageFilter("Images");
        },
        error:(err)=>{
          this.loader=false;
          this.toastr.error("Erorr Occurred While saving");
        }
      }); 
  }
  
  
  
   DocFilter(data: any) {
    const search = data.toLowerCase(); // Normalize the input
    this.docsInfo = this.curriculum.filter((course: any) =>  
      course.EntryType.toLowerCase().includes(search)
    );
  }
  
  vidinfo:any=[];
  
   VideoFilter(data: any) {
    const search = data.toLowerCase(); // Normalize the input
    this.vidinfo = this.curriculum.filter((course: any) =>  
      course.EntryType.toLowerCase().includes(search)
    );
    console.log(this.docsInfo)
  }
  
  audioinfo:any=[];
   AudioFilter(data: any) {
    const search = data.toLowerCase(); // Normalize the input
    this.audioinfo = this.curriculum.filter((course: any) =>  
      course.EntryType.toLowerCase().includes(search)
    );
  }
  
  imageinfo:any=[];
  
   ImageFilter(data: any) {
    const search = data.toLowerCase(); // Normalize the input
    this.imageinfo = this.curriculum.filter((course: any) =>  
      course.EntryType.toLowerCase().includes(search)
    );
  }
  
  
  retrieve:any=[];
  
  videoUrl!: SafeResourceUrl;
  
  Clicks(data: any) {
    this.retrieve=data;
    const rawUrl = this.retrieve.VideoUrl // or this.retrieve.VideoUrl
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(rawUrl);
  }
  
  getdatas:any=[];
  GetQuizInfo(){
       this.loader =true;
        this.apiservices.MyQuiz(this.params,localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
          this.loader=false;
          this.getdatas=d;
        },
        error:(err)=>{
          this.loader=false;
          this.toastr.error("Erorr Occurred While processing");
        }
      }); 
  }
  
  
  
}
