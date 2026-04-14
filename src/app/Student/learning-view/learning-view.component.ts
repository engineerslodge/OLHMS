import { Component } from '@angular/core';
import { SafeHtml, DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { EditorConfig, ST_BUTTONS } from 'ngx-simple-text-editor';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';


interface WeekGroup {
  WeekNumber: number;
  WeekLabel: string;
  Items: CurriculumItem[];
}


interface CurriculumItem {
  WeekNumber: number;
  WeekLabel: string;
  Id: string;
  CourseId: string;
  Title: string;
  EntryType: string;
  VideoUrl: string;
  ImageUrl: string;
  AudioUrl: string;
  Creator: string;
  Entrydate: string;
  LessonNote: string;
  isLock: boolean;
}

interface WeekGroup {
  WeekNumber: number;
  WeekLabel: string;
  Items: CurriculumItem[];
}


@Component({
  selector: 'app-learning-view',
  templateUrl: './learning-view.component.html',
  styleUrls: ['./learning-view.component.css']
})
export class LearningViewComponent {
  loader:boolean =false;
  loader2:boolean =false;
  name:any;
  email:any;
  class:any;
  center:any;
  userId:any;
names:any="";
  html : String = '';
    editorContent : string =''; 
    safeEditorContent: SafeHtml ='';
  
    config: EditorConfig = {
      placeholder: 'Type something...',
      buttons: ST_BUTTONS,
    };
    smart:any;
    params:any;
  constructor(private sanitizer: DomSanitizer, private apiservices :TeacherServicesService, private toastr : ToastrService, private route : ActivatedRoute){}

ngOnInit(): void {
  this.names = localStorage.getItem('studentname') ?? '';
  this.email = localStorage.getItem('email') ?? '';

  this.class = sessionStorage.getItem('class') ?? '';
  this.center = sessionStorage.getItem('center') ?? '';
  this.smart = sessionStorage.getItem('center') ?? '';

  this.route.queryParamMap.subscribe(params => {
    const id = params.get('Id');

    if (!id) {
      console.warn('Missing Id query parameter');
      return;
    }

    this.params = id;

    // ✅ FIRST: Load Academic Setup
    this.GetAcademicSetup();
  });
}


  
  infow:any=[];
  terms:any;
GetAcademicSetup() {
  this.loader = true;

  this.apiservices.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
    next: (d) => {
      this.loader = false;
      this.infow = d;

      if (this.infow.length > 0 && this.infow[0].SectionName) {
        this.terms = this.infow[0].SectionName;
        sessionStorage.setItem("terms", this.terms);
      } else {
        this.terms = null;
      }

      // ✅ NOW everything runs AFTER terms is ready
      this.GetCourseDetails(this.params);
      this.GetCurriculum();
      this.GetQuizInfo();
      this.GetCurriculumByWeeks(this.params);
      this.GetMCQByID();
    },

    error: (err) => {
      this.loader = false;
      this.apiservices.safeError("Error occurred while loading setup");
      console.log(err);
    }
  });
}


weeks2: WeekGroup[] = []; // ✅ initialized as an array
    GetCurriculumByWeeks(id:any){
      this.loader =true;
      this.apiservices.GetCurriculumByWeeks(id,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.weeks2 =d;
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
      }
    }); 
}


getWeekContent(week: any) {
  return {
    lessons: week.Items.filter((i:any) => i.EntryType.toLowerCase() === 'notes'),
    videos: week.Items.filter((i:any) => i.EntryType.toLowerCase() === 'video'),
    audio: week.Items.filter((i:any)=> i.EntryType.toLowerCase() === 'audio'),
    images: week.Items.filter((i:any)=> i.EntryType.toLowerCase() === 'images'),
    assignments: week.Items.filter((i:any) => i.EntryType.toLowerCase() === 'assignment' || i.EntryType.toLowerCase() === 'quiz')
  };
}


datas:any=[];
GetMCQByID(){
    this.loader =true;
      this.apiservices.GetMCQByID(this.class,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.datas =d;    
        this.FilterMe(this.params);
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
      }
    }); 
}


 FilterMe(data: any) {
  const search = data.toLowerCase(); // Normalize the input
  this.datas = this.datas.filter((course: any) =>  
    course.CourseId.toLowerCase().includes(search) && course.Questions.toLowerCase().includes('assessment')
  );
}


  info:any=[];

GetCourseDetails(id:any){
      this.loader =true;
      this.apiservices.GetCourseDetails(localStorage.getItem("ohlmstoken"),id, sessionStorage.getItem("terms")).subscribe({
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
