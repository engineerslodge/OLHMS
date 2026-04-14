import { HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import Locals from 'ngx-editor/lib/Locals';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent {
loader:boolean=false;
loader2:boolean =false;
names:any= '';
gettopics:any=[];

constructor(private sanitizer: DomSanitizer, private apiservices :TeacherServicesService, private toastr : ToastrService, private route : ActivatedRoute){}

ngOnInit(){
  // this.GetCousrses();
  this.GetMCQByID();
  this.GetSubjects();
  this.names = localStorage.getItem("teachername");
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



GetCousrses(){
    this.loader =true;
      this.apiservices.GetTitleID( localStorage.getItem("teachername"),localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.gettopics =d;       
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
      }
    }); 
}

qid:boolean=false;
hideopta:boolean=false;
hideoptb:boolean=false;
hideoptc:boolean=false;
hideoptd:boolean=false;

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

hidenoneboola:boolean=false;
hidenoneboolb:boolean=false;
hidenoneboolc:boolean=false;
hidenoneboold:boolean=false;
hidenoneboole:boolean=false;
hideanswer:boolean=false;



selectedQuestionType: string = '';

onQuestionTypeChange(event: any) {
  this.selectedQuestionType = event.target.value;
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



getMCQ :any=[];
datas:any=[];
GetMCQByID(){
    this.loader =true;
      this.apiservices.GetMCQByID( localStorage.getItem("email"),localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.getMCQ =d;   
        this.datas =d;    
        this.FilterMe()
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
      }
    }); 
}

 FilterMe() {
  this.getMCQ = this.datas.filter((course: any) =>  
    course.Questions.toLowerCase().includes('exam')
  );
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
    CourseId : courseid,
    QuizName : name,
    Questions : "Exam",
    PassMark :  passmark,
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

deleteId:any;
del(data:any){
this.deleteId = data;
}

DeleteMCq(){
 this.loader =true;
      this.apiservices.DeleteMCq(this.deleteId,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.GetMCQByID();
        this.toastr.success("Deleted Successfully")  
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While processing");
      }
    }); 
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


german:any='';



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
      this.apiservices.GetQuizInfo(this.courseid,localStorage.getItem("ohlmstoken")).subscribe({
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



}
