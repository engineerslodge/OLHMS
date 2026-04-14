import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { interval } from 'rxjs';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

declare var bootstrap: any;

@Component({
  selector: 'app-quiz-done',
  templateUrl: './quiz-done.component.html',
  styleUrls: ['./quiz-done.component.css']
})
export class QuizDoneComponent {
loader:boolean=false;
loader2:boolean =false;


gettopics:any=[];

  currentQuestion : number = 0;
  points : number = 0;
  counter : number = 200;
  correctAnswer : number =0;
  wrongAnswer : number = 0;
  interval$ : any;
  name:any;
  Show :boolean= true;
  Quiz: boolean  =false;
  QuizResult : boolean =false;
  subjects:any;
  Checker:boolean =false;
  Hider2 : boolean =false;
  GetAllQuestions :any=[];
  params:any;
  paramname:any;
  paramnames:any;
  progressValue: number = 0;
studentid:any;
class:any;
coursecode:any
constructor( private route : ActivatedRoute, private apiservices :TeacherServicesService, private toastr : ToastrService,private sanitizer: DomSanitizer){}

ngOnInit(){
  this.studentid = sessionStorage.getItem("studentusername");
  this.class = sessionStorage.getItem("class");
  
      this.route.queryParamMap.subscribe(params => {
        const id = params.get('ref');  // note: case-sensitive key 'Id'   
        const names = params.get('Id');  // note: case-sensitive key 'Id'   
        const coursec = params.get('CourseCode');  // note: case-sensitive key 'Id'    
        const title = params.get('quiz');  // note: case-sensitive key 'Id'         
     
        if (id) {
          this.params =id;
          sessionStorage.setItem("code", id)
          this.paramname = names;
          this.coursecode = coursec;
          this.paramnames = title;
          this.GetQuestion();
        }    
  });

}

sanitizeHtml(htmlContent: string): SafeHtml {
  return this.sanitizer.bypassSecurityTrustHtml(htmlContent);
}


SuccessModal() {
  const modalEl = document.getElementById('myModal');
  if (modalEl) {
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
}


FailedModal() {
  const modalEl = document.getElementById('failedModal');
  if (modalEl) {
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
}



GetQuestion(){
  this.loader=true;
  this.apiservices.QuizAttempt2(this.params,localStorage.getItem("ohlmstoken"), this.paramnames).subscribe({
    next:(d)=>{      
      this.loader=false;
      this.GetAllQuestions =d;          
      // Automatically detect question type and set visibility
      if (this.GetAllQuestions.length > 0) {
        const firstType = this.GetAllQuestions[0].Qustype || '';
        this.ChangeType(firstType);
      }
      this.startCounter();
    },
    error:(err)=>{
      this.loader =false;
      this.toastr.error("Failed to Accept Application at the moment!");
      }
  });
  
}


germanquestion:boolean=false;
hidenoneboolb:boolean=false;
hidenoneboolc:boolean=false;
hidenoneboold:boolean=false;
hidenoneboole:boolean=false;
hideanswer:boolean=false;

qid:boolean=false;
hideopta:boolean=false;
hideoptb:boolean=false;
hideoptc:boolean=false;
hideoptd:boolean=false;

selectedAnswers:any=[];

selectedQuestionType: string = '';

ChangeType(questiontype: any) {
  this.selectedQuestionType = questiontype;
  // this.toastr.success(questiontype);
  
  this.qid = false;
  this.hideopta = false;
  this.hideoptb = false;
  this.hideoptc = false;
  this.hideoptd = false;

  this.germanquestion = false;
  this.hidenoneboolb = false;
  this.hidenoneboolc = false;
  this.hidenoneboold = false;
  this.hidenoneboole = false;

  // Reset selected answers
  this.selectedAnswers = [];

  // Logic based on question type
  switch(this.selectedQuestionType) {
    case 'SCWI':
    case 'SCWthI':
    case 'SWI':
    case 'SWthI':
      this.hideopta = true;
      this.hideoptb = true;
      this.hideoptc = true;
      this.hideoptd = true;
      this.hidenoneboole =false;
      this.germanquestion =false;

      break;   

    case 'GWI':
    case 'GWthI':
      this.hideopta = false;
      this.hideoptb = false;
      this.hideoptc = false;
      this.hideoptd = false;
      this.hidenoneboole =false;
      this.germanquestion = true;      
    break; 

   case 'BWI':
   case 'BWthI':
      this.hideopta = true;
      this.hideoptb = true;    
      this.germanquestion = false;
      this.hideoptc = false;
      this.hideoptd = false;
      this.hidenoneboole =false;

     
    break;  

    case 'MCW':
    case 'MCWthI':
      this.hideopta = false;
      this.hideoptb = false;
      this.hideoptc = false;
      this.hideoptd = false;
      this.hidenoneboole =true;
      break;  

    default:
      // Fallback
      this.qid = false;
      this.hideopta = false;
      this.hideoptb = false;
      this.hideoptc = false;
      this.hideoptd = false;
      this.germanquestion = false;
      this.hidenoneboolb = false;
      this.hidenoneboolc = false;
      this.hidenoneboold = false;
      this.hidenoneboole = false;
  }

}

selectedAnswer: string[] = [];

onMultipleAnswerChange(event: any) {
  const value = event.target.value;
  const checked = event.target.checked;

  if (checked) {
    // Add option if checked
    if (!this.selectedAnswer.includes(value)) {
      this.selectedAnswer.push(value);
    }
  } else {
    // Remove option if unchecked
    this.selectedAnswer = this.selectedAnswer.filter(v => v !== value);
  }
}

startCounter() {
  // Prevent multiple intervals
  if (this.interval$) {
    this.interval$.unsubscribe();
  }

  // Ensure counter starts at 200
  this.counter = 200;

  this.interval$ = interval(1000).subscribe(() => {
    this.counter--;

    if (this.counter <= 0) {
      this.currentQuestion++;
      this.points += 0;

      // Reset counter for next question
      this.counter = 200;

      // Optionally, move to next question automatically
      if (this.currentQuestion >= this.GetAllQuestions.length) {
        this.Show = false;
        this.Quiz = false;
        this.QuizResult = true;
        this.stopCounter();
      }
    }
  });

  // Optional: stop counter after 10 minutes (600,000 ms)
  setTimeout(() => {
    if (this.interval$) {
      this.interval$.unsubscribe();
      this.interval$ = null;
    }
  }, 600000);
}


stopCounter() {
  if (this.interval$) {
    this.interval$.unsubscribe();
    this.interval$ = null;
  }
  this.counter = 0;
}

resetCounter() {
  this.stopCounter();
  this.counter = 200;
  this.startCounter();
}

resetQuiz() {
  this.stopCounter();   // stop first to prevent double interval
  this.points = 0;
  this.currentQuestion = 0;
  this.counter = 200;
  this.startCounter();
  this.GetQuestion();
}



NextQuestion(){
 
  if(this.currentQuestion+1 === this.GetAllQuestions.length){
    this.Show =false;
    this.Quiz =false;
    this.QuizResult =true;    
    this.stopCounter();
  }

  this.currentQuestion++;
  
}

prevQuestion(){
  this.currentQuestion--;
  this.points -= 5;
  this.toastr.error("You Loose 5 Marks for going back");
}

reload(){
  this.currentQuestion = 0;
}


answer(currentQno:any,option:any){
  // this.toastr.info(currentQno +':'+ option + '-' + this.GetAllQuestions[currentQno].answer) ;
  if(currentQno+1 === this.GetAllQuestions.length){
    this.Show =false;
    this.Quiz =false;
    this.Hider2=false
    this.QuizResult =true;
    this.stopCounter();
    // this.save();
  }
   if(option.toString() === this.GetAllQuestions[currentQno].answer){
    this.points += 5;   
    this.correctAnswer ++;
    this.SuccessModal();
    
     setTimeout(()=>{
      this.currentQuestion ++;
      this.resetCounter();    
     },1000);        
    
    //  this.toastr.success("Correct Answer");      
  }
  else{     
  setTimeout(()=>{
    this.points +=0;
    this.wrongAnswer ++;
    this.currentQuestion ++;
    this.resetCounter();     
    this.FailedModal(); 
    // this.toastr.error("wrong Answer");
  },1000);   
  }

  this.progressValue = ((currentQno + 1) / this.GetAllQuestions.length) * 100;
  // Reset selected answers for new question
  this.selectedAnswer = [];

  // Optional: Reset all checkboxes manually in DOM (extra safety)
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach((cb: any) => (cb.checked = false));

  const nextType = this.GetAllQuestions[currentQno+1].Qustype;
  this.ChangeType(nextType);
}

continue(){
this.resetCounter();
}

color1: any= '';
color2: any ='';
color3: any ='';
color4: any = '';
isCorrect : boolean =false

handleAnswerClick1(isCorrect: boolean) {
  if (isCorrect) {
    this.color1 = 'green';
    this.color2 ='';
    this.color3 = '';
    this.color4 ='';
    this.colortext ='white';
  } else {
    this.color1 = 'red';
    this.color2 ='';
    this.color3 = '';
    this.color4 ='';
    this.colortext ='white';
  }
  // After a short delay, reset the color
  setTimeout(() => {
    this.color1 = ''; // Reset color to default (or null/undefined to remove inline style)
    this.color2 ='';
    this.color3 = '';
    this.color4 ='';
    this.colortext ='black';
  }, 1000); // Adjust delay as needed
}

handleAnswerClick2(isCorrect: boolean) {
  if (isCorrect) {
    this.color2 = 'green';
    this.color1 ='';
    this.color3 = '';
    this.color4 ='';
    this.colortext ='white';

  } else {
    this.color2 = 'red';
    this.color1 ='';
    this.color3 = '';
    this.color4 ='';
    this.colortext ='white';

  }
  // After a short delay, reset the color
  setTimeout(() => {
    this.color2 = ''; 
    this.color1 ='';
    this.color3 = '';
    this.colortext ='black';
    this.color4 ='';// Reset color to default (or null/undefined to remove inline style)
  }, 1000); // Adjust delay as needed
}

handleAnswerClick3(isCorrect: boolean) {
  if (isCorrect) {
    this.color3 = 'green';
    this.color2 ='';
    this.color1 = '';
    this.color4 ='';
    this.colortext ='white';

  } else {
    this.color3 = 'red';
    this.color2 ='';
    this.color1 = '';
    this.color4 ='';
    this.colortext ='white';

  }
  // After a short delay, reset the color
  setTimeout(() => {
    this.color3 = '';
    this.color2 ='';
    this.color1 = '';
    this.colortext ='black';

    this.color4 =''; // Reset color to default (or null/undefined to remove inline style)
  }, 1000); // Adjust delay as needed
}
colortext:any='black';
handleAnswerClick4(isCorrect: boolean) {
  if (isCorrect) {
    this.color4 = 'green';
    this.color2 ='';
    this.color3 = '';
    this.color1 ='';
    this.colortext ='white';
  } else {
    this.color4 = 'red';
    this.color2 ='';
    this.color3 = '';
    this.color1 ='';
    this.colortext ='white';
  }
  // After a short delay, reset the color
  setTimeout(() => {
    this.color4 = '';
    this.color2 ='';
    this.color3 = '';
    this.colortext ='black';
    this.color1 =''; // Reset color to default (or null/undefined to remove inline style)
  }, 1000); // Adjust delay as needed
}


PostMCQSCore(){
  let percentage = (Number(this.correctAnswer) /  Number(this.GetAllQuestions.length))* 100

let payload = {
    Id : this.coursecode,
    token  :  localStorage.getItem("ohlmstoken"),
    StudentName : localStorage.getItem("studentname"),
    StudentId : this.studentid,
    Class :  this.class,
    Score :  percentage,
    CourseName  : this.paramname,
    Session :  sessionStorage.getItem("session") ,
    Term : sessionStorage.getItem("term"), 
    QuizId : sessionStorage.getItem("code"),
    codecheck: this.paramnames
  };

   this.loader =true;
      this.apiservices.PostMCQSCore(payload).subscribe({
      next:(d)=>{
        this.toastr.success("Assessment Scores Sumbitted!")  
        this.loader=false;       
        // window.location.href='/LearnPage'; 
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("No Submission Allowed");
        this.toastr.error(err.error.Message);
      }
  }); 


}




}
