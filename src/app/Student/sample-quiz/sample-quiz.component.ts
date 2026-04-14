import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { interval } from 'rxjs';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-sample-quiz',
  templateUrl: './sample-quiz.component.html',
  styleUrls: ['./sample-quiz.component.css']
})
export class SampleQuizComponent {
loader:boolean=false;
loader2:boolean =false;

gettopics:any=[];

  currentQuestion : number = 0;
  points : number = 0;
  counter : number = 60;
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
  progressValue: number = 0;
studentid:any;
class:any;
constructor( private route : ActivatedRoute, private apiservices :TeacherServicesService, private toastr : ToastrService,private sanitizer: DomSanitizer){}

ngOnInit(){
  this.studentid = sessionStorage.getItem("studentusername");
  this.class = sessionStorage.getItem("class");
  
      this.route.queryParamMap.subscribe(params => {
        const id = params.get('ref');  // note: case-sensitive key 'Id'   
        const names = params.get('Id');  // note: case-sensitive key 'Id'         
        if (id) {
          this.params =id;
          this.paramname = names;
          this.GetQuestion();
        }
      });

}

sanitizeHtml(htmlContent: string): SafeHtml {
  return this.sanitizer.bypassSecurityTrustHtml(htmlContent);
}


GetQuestion(){

  this.loader=true;
  this.apiservices.QuizAttempt(this.params,localStorage.getItem("ohlmstoken")).subscribe({
    next:(d)=>{
     
      this.loader=false;
      this.GetAllQuestions =d;     
      this.startCounter();
    },
    error:(err)=>{
      this.loader =false;
      this.toastr.error("Failed to Accept Application at the moment!");
      }
  });
}


startCounter(){
  this.interval$ = interval(1000).subscribe( val=>{
  this.counter --;
  if(this.counter ===0){
    this.currentQuestion ++;
    this.points +=0;
    this.counter =60;
  }
  });
  setTimeout(()=>{
    this.interval$.unsubscribe();
  },600000);
}

stopCounter(){
  this.interval$.unsubscribe();
  this.counter=0;
}
resetCounter(){
  this.stopCounter();
  this.counter =60;
  this.startCounter();
}

resetQuiz(){
  this.resetCounter();
  this.GetQuestion();
  this.points =0;
  this.counter =60;
  this.currentQuestion =0;
}



NextQuestion(){
  if(this.currentQuestion+1 === this.GetAllQuestions.length){
    this.Show =false;
    this.Quiz =false;
    this.QuizResult =true;
    this.stopCounter();
    // this.save();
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
  if(option === this.GetAllQuestions[currentQno].answer){
    this.points += 5;   
    this.correctAnswer ++;
    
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
    // this.toastr.error("wrong Answer");
  },1000);   
  }

  this.progressValue = ((currentQno + 1) / this.GetAllQuestions.length) * 100;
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

let payload = {
    token  :  localStorage.getItem("ohlmstoken"),
    StudentName : localStorage.getItem("studentname"),
    StudentId : this.studentid,
    Class :  this.class,
    Score :  this.correctAnswer,
    CourseName  : this.paramname,
    Session :  sessionStorage.getItem("session") ,
    Term : sessionStorage.getItem("term"), 
    QuizId : this.params,
  };

   this.loader =true;
      this.apiservices.PostMCQSCore(payload).subscribe({
      next:(d)=>{
        this.toastr.success("Assessment Scores Sumbitted!")  
        this.loader=false;       
        window.location.href='/LearnPage'; 
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
      }
  }); 


}




}
