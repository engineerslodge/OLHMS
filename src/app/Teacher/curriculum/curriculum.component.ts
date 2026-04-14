import { HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { EditorConfig, ST_BUTTONS } from 'ngx-simple-text-editor';
import { ToastrService } from 'ngx-toastr';
import { filter } from 'rxjs';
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
  selector: 'app-curriculum',
  templateUrl: './curriculum.component.html',
  styleUrls: ['./curriculum.component.css']
})

export class CurriculumComponent {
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

    
german:any='';
qid:boolean=false;
hideopta:boolean=false;
hideoptb:boolean=false;
hideoptc:boolean=false;
hideoptd:boolean=false;

hidenoneboola:boolean=false;
hidenoneboolb:boolean=false;
hidenoneboolc:boolean=false;
hidenoneboold:boolean=false;
hidenoneboole:boolean=false;
hideanswer:boolean=false;

    
    params:any;
  constructor(private sanitizer: DomSanitizer, private apiservices :TeacherServicesService, private toastr : ToastrService, private route : ActivatedRoute){}

  
    ngOnInit(): void {
  // Load from localStorage
  this.names = localStorage.getItem('teachername') ?? '';
  this.email = localStorage.getItem('email') ?? '';
  this.class = localStorage.getItem('assignedclass') ?? '';
  this.center = localStorage.getItem('center') ?? '';

  // Read query parameter
  this.route.queryParamMap.subscribe(params => {
    const id = params.get('Id'); // case-sensitive

    if (!id) {
      console.warn('Missing Id query parameter');
      return;
    }

    this.params = id;

    // Load required data
    this.GetCurriculum();
    this.GetQuizInfo();
    this.GetCourseDetails(id);
    this.GetCurriculumByWeeks(id);
    this.GetMCQByID();
    this.GetAcademicSetup();
  });

}

    


infow: any[] = [];
terms: string | null = null;

GetAcademicSetup() {
  this.loader = true;

  this.apiservices
    .GetAcademicSetup(localStorage.getItem("ohlmstoken"))
    .subscribe({
      next: (d: any[]) => {
        this.loader = false;
        this.infow = d;

        if (this.infow.length > 0 && this.infow[0].SectionName) {
          this.terms = this.infow[0].SectionName;
           sessionStorage.setItem("terms",this.infow[0].SectionName);
        } else {
          this.terms = null;
        }
         
      },
      error: (err) => {
        this.loader = false;
        this.apiservices.safeError("Error occurred while loading");
        console.error(err);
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
        ////console.log(this.curriculum);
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


DeleteCourseId(id:any){
   this.loader =true;
      this.apiservices.DeleteCourseId(id,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.toastr.success("Deleted Successfully!");
        this.GetCurriculum();
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
        ////console.log(err);
      }
    }); 
}

Lock(id:any){
   this.loader =true;
      this.apiservices.ToggleLock(id,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.toastr.success("Action Successfully!");
        this.GetCurriculum();
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
        ////console.log(err);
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
  ////console.log(this.docsInfo)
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





AddDocs(titles:any,weeks:any){

  if(this.editorContent != "" && weeks !=""){
  let payload = {
    token : localStorage.getItem("ohlmstoken"),
    CourseId: this.params,
    Title : titles,
    EntryType : 'Notes',
    VideoUrl : '',
    AudioUrl : '',
    ImageUrl : '',
    Creator :  this.class,
    LessonNote : this.editorContent,
    Schedules : weeks
  };
  this.loader2 =true;
      this.apiservices.AddCurriculum(payload).subscribe({
      next:(d)=>{
        this.loader2=false;
        this.toastr.success("Course Added Successfully!");     
         // Read query parameter
  this.route.queryParamMap.subscribe(params => {
    const id = params.get('Id'); // case-sensitive

    if (!id) {
      console.warn('Missing Id query parameter');
      return;
    }

    this.params = id;

    // Load required data
    this.GetCurriculum();
    this.GetQuizInfo();
    this.GetCourseDetails(id);
    this.GetCurriculumByWeeks(id);
    this.GetMCQByID();
    this.GetAcademicSetup();
  });


      },
      error:(err)=>{
        this.loader2=false;
        this.toastr.error("Erorr Occurred While saving");
      }
    }); 
  }
  else{
    this.toastr.error("Please Paste Lesson Notes!");
  }

}

retrieve:any=[];

videoUrl!: SafeResourceUrl;

Clicks(data: any) {
  this.retrieve=data;
  const rawUrl = this.retrieve.VideoUrl // or this.retrieve.VideoUrl
  this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(rawUrl);
}


selectedFile: any | undefined;
imageurl:any;

onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
}


Upload(titles:any,description:any,uploadtype:any,weeks:any){

  if(titles === "" && description === "" && uploadtype ===""){
    this.toastr.warning("Please Provide Detailed Information!")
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
          // ////console.log(`Upload progress: ${progress}%`);
          // Update your progress bar or any UI element accordingly
        } else if (event.type === HttpEventType.Response) {
          this.imageurl = event.body; 
          
    let payload = {
    token : localStorage.getItem("ohlmstoken"),
    CourseId: this.params,
    Title : titles,
    EntryType : uploadtype,
    VideoUrl : this.imageurl,
    AudioUrl : this.imageurl,
    ImageUrl : this.imageurl,
    Creator :  this.name,
    LessonNote : description,
    Schedules : weeks
  };
      this.loader2=true;
      this.apiservices.AddCurriculum(payload).subscribe({
      next:(d)=>{
        this.loader2=false;
        this.toastr.success("Course Added Successfully!");     
        this.GetCurriculum();
         // Read query parameter
  this.route.queryParamMap.subscribe(params => {
    const id = params.get('Id'); // case-sensitive

    if (!id) {
      console.warn('Missing Id query parameter');
      return;
    }

    this.params = id;

    // Load required data
    this.GetCurriculum();
    this.GetQuizInfo();
    this.GetCourseDetails(id);
    this.GetCurriculumByWeeks(id);
    this.GetMCQByID();
    this.GetAcademicSetup();
  });

      },
      error:(err)=>{
        this.loader2=false;
        this.toastr.error("Erorr Occurred While saving");
        this.toastr.error(err.error.Message);
      }
    }); 
          }
          },
    error:(err:any)=>{
      this.loader2 =false;
      this.loader=false;
      this.toastr.error(err.error.Message);
      // ////console.log(err)
    }});
}
else{
  this.toastr.error("Please Upload a Media!");
}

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

Add(courseid:any,name:any,question:any,passmark:any,duration:any){

  if (
  courseid.trim() === "" &&
  name.trim() === "" &&
  question.trim() === "" &&
  passmark.trim() === "" &&
  duration.trim() === ""
) {
  this.toastr.error("Please provide detailed information!");
  return;
}
 
  let payload = {
    token  :  localStorage.getItem("ohlmstoken"),
    CourseId : this.params,
    QuizName : name,
    Questions : 'Assessment',
    PassMark :  courseid,
    Durations  : duration,
    UploaderName : localStorage.getItem("teachername"),
    UploaderEmail :  localStorage.getItem("email"),
    Classes : localStorage.getItem("assignedclass")
  };

   this.loader2 =true;
      this.apiservices.PostMCQ(payload).subscribe({
      next:(d)=>{
        this.toastr.success("Sucessfully Created!")  
        this.loader2=false;
        this.GetMCQByID();  
        
      },
      error:(err)=>{
        this.loader2=false;
        this.toastr.error("Erorr Occurred While saving");
      }
  }); 

}





getMCQ :any=[];
datas:any=[];
GetMCQByID(){
    this.loader =true;
      this.apiservices.GetMCQByID( localStorage.getItem("email"),localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.getMCQ =d;   
        this.datas =d;    
        this.FilterMe(this.params);
        // console.log(this.datas);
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

courseid:any;

GetID(data:any){
this.courseid = data;
this.toastr.success(this.courseid)
this.GetQuizBack();
}

PostNow(questions:any,optiona:any,optionb:any,optionc:any,optiond:any,answer:any){

  if (
  questions.trim() === "" &&
  optiona.trim() === "" &&
  optionb.trim() === "" &&
  optionc.trim() === "" &&
  optiond.trim() === ""
) {
  this.toastr.error("Please provide detailed information!");
  return;
}

let selectedAnswer ='';

if(answer === "OptionA"){
  selectedAnswer = optiona;
}
if(answer === "OptionB"){
  selectedAnswer = optionb;
}
if(answer === "OptionC"){
  selectedAnswer = optionc;
}
if(answer === "OptionD"){
  selectedAnswer = optiond;
}

let payload = {
    token  :  localStorage.getItem("ohlmstoken"),
    CourseId : this.courseid,
    Question : questions,
    OptionA :  optiona,
    OptionB :  optionb,
    OptionC  : optionc,
    OptionD :  optiond,
    Answer :  selectedAnswer,
    Creator : localStorage.getItem("email"),
  };

   this.loader2 =true;
      this.apiservices.PostQuestions(payload).subscribe({
      next:(d)=>{
        this.toastr.success("Sucessfully Created!")  
        this.loader2=false;
        this.GetQuizBack();  
        
      },
      error:(err)=>{
        this.loader2=false;
        this.toastr.error("Erorr Occurred While saving");
      }
  }); 

}




selectedImages: any = {
  question: null,
  a: null,
  b: null,
  c: null,
  d: null
};
 
onImageSelected(event: any, type: string) {
  const file = event.target.files[0] ;
  const file2 = event.target.files[1] ;
  
  if (file || file2) {
    this.selectedImages[type] = file;
   
  }
}




selectedQuestionType: string = '';

onQuestionTypeChange(event: any) {
  this.selectedQuestionType = event.target.value;
  this.toastr.success(this.selectedQuestionType);
  
  if(this.selectedQuestionType === "")
  {
      this.hidenoneboole = false;
  }
  this.hideanswer = false;

  // Show multiple-choice answers only for MCWI and MCWthI
  if (this.selectedQuestionType === 'MCWI' || this.selectedQuestionType === 'MCWthI') {
    this.hideanswer = true; // Show multiple-choice checkboxes
    this.hidenoneboole = false;
  } else {
    this.hideanswer = false; // Hide for all other types
    this.hidenoneboole = false;
  }

  // Reset all flags
  this.qid = false;
  this.hideopta = false;
  this.hideoptb = false;
  this.hideoptc = false;
  this.hideoptd = false;

  this.hidenoneboola = false;
  this.hidenoneboolb = false;
  this.hidenoneboolc = false;
  this.hidenoneboold = false;
  this.hidenoneboole = false;

  // Reset selected answers
  this.selectedAnswers = [];

  // Logic based on question type
  switch(this.selectedQuestionType) {
    case 'SCWI':
    case 'SWI':
    case 'MCWI':
      this.qid = true;           // Show image upload
      this.hideopta = true;
      this.hideoptb = true;
      this.hideoptc = true;
      this.hideoptd = true;
      this.hidenoneboole =true;
      break;

    
    case 'GWI':
      this.qid = true;
      this.hideopta = false;
      this.hideoptb = false;
      this.hideoptc = false;
      this.hideoptd = false;
      this.hidenoneboola = true;
      this.hidenoneboolb = true;
      this.hidenoneboolc = true;
      this.hidenoneboold = true;
      this.hidenoneboole = false;
      this.hideanswer =true;
    break; 

   case 'GWthI':
      this.qid = false;
      this.hideopta = false;
      this.hideoptb = false;
      this.hideoptc = false;
      this.hideoptd = false;
      this.hidenoneboola = true;
      this.hidenoneboolb = true;
      this.hidenoneboolc = true;
      this.hidenoneboold = true;
      this.hidenoneboole = false;
      this.hideanswer =true;
    break;  

    case 'SCWthI':
    case 'SWthI':
    case 'MCWthI':
      this.qid = false;
      this.hideopta = false;
      this.hideoptb = false;
      this.hideoptc = false;
      this.hideoptd = false;
      this.hidenoneboole =true;
      break;

    case 'BWI':
      this.qid = true;
      this.hideopta = true;
      this.hideoptb = true;
      this.hidenoneboolc = true;
      this.hidenoneboold = true;
      this.hidenoneboole =true;
      break;

    case 'BWthI':
      this.qid = false;
      this.hideopta = false;
      this.hideoptb = false;
      this.hidenoneboolc = true;
      this.hidenoneboold = true;
      this.hidenoneboole =true;
      break;

    default:
      // Fallback
      this.qid = false;
      this.hideopta = false;
      this.hideoptb = false;
      this.hideoptc = false;
      this.hideoptd = false;
      this.hidenoneboola = false;
      this.hidenoneboolb = false;
      this.hidenoneboolc = false;
      this.hidenoneboold = false;
      this.hidenoneboole = false;
  }
}



// When submitting
getFinalAnswer(singleAnswer: string, options: any) {
  if (this.selectedQuestionType.includes('MC')) {
    return this.selectedAnswers.join(', '); // Multiple-choice answers
  } else {
    // Single choice: map value to actual option
    switch(singleAnswer) {
      case 'OptionA': return options.a;
      case 'OptionB': return options.b;
      case 'OptionC': return options.c;
      case 'OptionD': return options.d;
      default: return '';
    }
  }
}

selectedAnswers: string[] = [];
selectedAnswersString: string = "";

onMultipleAnswerChange(event: any) {
  const value = event.target.value;
  const checked = event.target.checked;

  if (checked) {
    // Add option if checked
    if (!this.selectedAnswers.includes(value)) {
      this.selectedAnswers.push(value);
    }
  } else {
    // Remove option if unchecked
    this.selectedAnswers = this.selectedAnswers.filter(v => v !== value);
  }

   // Convert array to comma-separated string
  this.selectedAnswersString = this.selectedAnswers.join(", ");
}



onInputChange2(data: any) {
  // If search input is empty, reload the original data
  if (!data || data.trim() === "") {
    this.GetMCQByID();
    return;
  }

  const search = data.toLowerCase().trim();

  // Filter safely with null-checking
  this.getMCQ = this.datas.filter((course: any) => {
    const question = (course.Questions || "").toLowerCase();
    return question.includes(search);
  });
}




deleteId:any;
del(data:any){
this.deleteId = data;
}

DeleteMCq(){
 this.loader =true;
      this.apiservices.DeleteMCq(this.deleteId,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
       
        
        this.toastr.success("Deleted Successfully")  
         this.loader=false;

          // Read query parameter
  this.route.queryParamMap.subscribe(params => {
    const id = params.get('Id'); // case-sensitive

    if (!id) {
      console.warn('Missing Id query parameter');
      return;
    }

    this.params = id;

    // Load required data
    this.GetCurriculum();
    this.GetQuizInfo();
    this.GetCourseDetails(id);
    this.GetCurriculumByWeeks(id);
    this.GetMCQByID();
    this.GetAcademicSetup();
  });


      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While processing");
      }
    }); 
}




PostNow2(
  questions: any, 
  optiona: any, 
  optionb: any, 
  optionc: any, 
  optiond: any, 
  answer: any
) {
  // 1️⃣ Validate text input
  const requiredFields = [questions];
  if (requiredFields.some(f => !f || f.trim() === "")) {
    this.toastr.error("All fields (Question and Options A–D) are required!");
    return;
  }

  let selectedAnswer = '';

  // ✅ Dynamic Multiple-choice handling
  if (this.selectedQuestionType.includes('MC') && this.selectedAnswers?.length > 0) {
    const optionsMap: { [key: string]: string } = {};
    if (optiona) optionsMap['A'] = optiona;
    if (optionb) optionsMap['B'] = optionb;
    if (optionc) optionsMap['C'] = optionc;
    if (optiond) optionsMap['D'] = optiond;
    // Extendable for optionE, optionF, etc.

    selectedAnswer = this.selectedAnswers
      .map(opt => optionsMap[opt] || '')   // Map letters to option text
      .filter(x => x !== '')               // Remove empty selections
      .join(', ');                         // Join into comma-separated string
  }

  // ✅ German Words / GW type
  else if (this.selectedQuestionType.includes('GW') && this.german != "") {
    selectedAnswer = this.german;
  }

  // ✅ Single-choice fallback
  else if (answer) {
    const singleChoiceMap: { [key: string]: string } = {
      OptionA: optiona,
      OptionB: optionb,
      OptionC: optionc,
      OptionD: optiond
    };

    selectedAnswer = singleChoiceMap[answer] || answer;
  }

  this.loader2 = true;

  // Prepare all selected image keys
  const imageKeys = Object.keys(this.selectedImages).filter(k => this.selectedImages[k]);

  // If no image selected, directly post
  if (imageKeys.length === 0) {
    this.submitQuizWithImages(questions, optiona, optionb, optionc, optiond, selectedAnswer, {});
    return;
  }

  // Else upload all selected images
  const uploadedUrls: any = {};
  let uploadCount = 0;

  imageKeys.forEach(key => {
    const formData = new FormData();
    formData.append('file', this.selectedImages[key]);

    this.apiservices.SaveVideo(formData).subscribe({
      next: (event: any) => {
        if (event.type === HttpEventType.Response) {
          uploadedUrls[key] = event.body;
          uploadCount++;

          // When all uploads are done, post the quiz
          if (uploadCount === imageKeys.length) {
            this.submitQuizWithImages(questions, optiona, optionb, optionc, optiond, selectedAnswer, uploadedUrls);
          }
        }
      },
      error: () => {
        this.loader2 = false;
        this.toastr.error(`Failed to upload image for ${key}`);
      }
    });
  });
}


submitQuizWithImages(
  questions: any,
  optiona: any,
  optionb: any,
  optionc: any,
  optiond: any,
  answer: any,
  imageUrls: any
) {
  const payload = {
    token: localStorage.getItem("ohlmstoken"),
    CourseId: this.courseid,
    Question: questions,
    OptionA: optiona,
    OptionB: optionb,
    OptionC: optionc,
    OptionD: optiond,
    Answer: answer,
    Creator: localStorage.getItem("assignedclass"),

    // Add image URLs safely
    QuestionImage: imageUrls['question'] || null,
    ImageA: imageUrls['a'] || null,
    ImageB: imageUrls['b'] || null,
    ImageC: imageUrls['c'] || null,
    ImageD: imageUrls['d'] || null,
    Qustype :  this.selectedQuestionType
  };

  //console.log(payload)

  this.apiservices.PostQuestions(payload).subscribe({
    next: () => {
      this.toastr.success("Quiz saved successfully!");
      this.loader2 = false;
      this.GetQuizBack();
    },
    error: (err) => {
      this.loader2 = false;
      this.toastr.error("Error saving quiz data!");
      //console.log(err)
    }
  });
}


getdata:any=[];
GetQuizBack(){
     this.loader =true;
      this.apiservices.GetQuizInfo2(this.courseid,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.getdata=d;
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While processing");
      }
    }); 
}


DeleteInfo(Id:any){
 this.loader =true;
      this.apiservices.DeleteQuizInfo(Id,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.GetQuizBack();
        this.toastr.success("Deleted Successfully")  
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While processing");
      }
    }); 
}


GetIDS(data:any){
   this.loader =true;
      this.apiservices.DeleteQuizInfo2(data,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.GetQuizBack();
         // Read query parameter
  this.route.queryParamMap.subscribe(params => {
    const id = params.get('Id'); // case-sensitive

    if (!id) {
      console.warn('Missing Id query parameter');
      return;
    }

    this.params = id;

    // Load required data
    this.GetCurriculum();
    this.GetQuizInfo();
    this.GetCourseDetails(id);
    this.GetCurriculumByWeeks(id);
    this.GetMCQByID();
    this.GetAcademicSetup();
  });

        this.toastr.success("Deleted Successfully")  
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While processing");
      }
    }); 
}



}
