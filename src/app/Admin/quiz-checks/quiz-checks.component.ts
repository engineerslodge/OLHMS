import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-quiz-checks',
  templateUrl: './quiz-checks.component.html',
  styleUrls: ['./quiz-checks.component.css']
})
export class QuizChecksComponent {

  loader:boolean=false;
  loader2:boolean =false;  
  gettopics:any=[];
  
    email : any;
    name : any;
    counter : number = 60;
    correctAnswer : number =0;
    wrongAnswer : number = 0;
    interval$ : any;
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
  
  constructor( private route : ActivatedRoute, private apiservices :TeacherServicesService, private toastr : ToastrService,private sanitizer: DomSanitizer){}
  
  ngOnInit(){
  
  this.name  = localStorage.getItem("adminname");
  this.email = localStorage.getItem("email");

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
        console.log(d)  
      },
      error:(err)=>{
        this.loader =false;
        this.toastr.error("Failed to Accept Application at the moment!");
        }
    });
  }
  
  

}
