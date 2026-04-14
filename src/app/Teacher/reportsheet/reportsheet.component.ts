import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { first } from 'rxjs';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-reportsheet',
  templateUrl: './reportsheet.component.html',
  styleUrls: ['./reportsheet.component.css']
})
export class ReportsheetComponent {
loader:boolean =false;
loader2:boolean =false;
name:any;
email:any;
class:any;
center:any;
infodata:any=[];

studentid:any;
studentname:any;
terms:any;
sessions:any;

constructor( private apiservices :TeacherServicesService, private toastr : ToastrService, private route : ActivatedRoute){}

  ngOnInit() {
    this.name  = localStorage.getItem("teachername");
    this.email = localStorage.getItem("email");
    this.class = localStorage.getItem("assignedclass");
    this.center = localStorage.getItem("center"); 

    this.route.queryParamMap.subscribe(params => {
        const id = params.get('Id');  // note: case-sensitive key 'Id'
        const name = params.get('name');
        const classes = params.get('Class');
        if (id) {
          this.studentid =id;
          this.studentname =name;
          
        }

      });

    this.GetAcademicSetup();
   
    this.GetSubjects();
  }

  info:any=[];
  
GetAcademicSetup(){
  this.loader =true;
  this.apiservices.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.info =d;
        //console.log(d)
        this.terms = this.info[0].SectionName;
        this.sessions = this.info[0].SessionName;
         this.GetScore();
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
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

Scores:any=[];
GetScore(){
 this.loader =true;
  this.apiservices.GetCurrentScore(localStorage.getItem("ohlmstoken"),this.studentid,this.terms,this.sessions,this.class).subscribe({
      next:(d)=>{
        this.loader=false;
        this.Scores =d;   
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}



DeleteScore(id:any){
 this.loader =true;
  this.apiservices.DeleteScore(id,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.toastr.success("Deleted Successfully!");
        this.GetAcademicSetup();
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}

DeleteComment(){
 this.loader =true;
  this.apiservices.DeleteComment(this.studentid,localStorage.getItem("ohlmstoken"),this.sessions,this.terms).subscribe({
      next:(d)=>{
        this.loader=false;
        this.toastr.success("Deleted Successfully!");
        this.GetAcademicSetup();
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}

editdata:any =[];
Edit(data:any){
this.editdata =data;
console.log(data)
}


UpdateScore(firstca:any,secondca:any,examscore:any){

  // thirdca = 0;

  const first = Number(firstca);
  const second = Number(secondca);
  // const third = Number(thirdca);
  const exam = Number(examscore);

  const TTCA = first + second;
  const total = TTCA + exam;

  // Validate: Check if any input is null, empty, NaN, or less than 0
  if (
    firstca === '' || secondca === ''  || examscore === '' ||
    isNaN(first) || isNaN(second) || isNaN(exam)
  ) {
    this.toastr.error('Please enter valid numeric values for all score fields.');
    return;
  }
  
  let payload = {
    token: localStorage.getItem("ohlmstoken"),
    Id: this.editdata.id,
    firstca: first,
    secondca: second,
    TTCA: TTCA,
    examScore: exam,
    totalscores: total,
    sessions: this.sessions,
    terms: this.terms,
  };

  this.loader2 =true;
  this.apiservices.UpdateScore(payload).subscribe({
      next:(d)=>{
        this.loader2=false;        
        this.toastr.success(this.editdata.Subject_Name +" Record Saved Successfully!");
        this.GetScore();
      },
      error:(err)=>{
        this.loader2=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        this.apiservices.safeError(err.error.Message);
        console.log(err);
      }
  });

}

InsertScores(subjects:any,firstca:any,secondca:any,examscore:any){

  // thirdca = 0;

  const first = Number(firstca);
  const second = Number(secondca);
  // const third = Number(thirdca);
  const exam = Number(examscore);

  const TTCA = first + second;
  const total = TTCA + exam;

  // Validate: Check if any input is null, empty, NaN, or less than 0
  if (
    firstca === '' || secondca === ''  || examscore === '' ||
    isNaN(first) || isNaN(second) || isNaN(exam)
  ) {
    this.toastr.error('Please enter valid numeric values for all score fields.');
    return;
  }
  
  let payload = {
    token: localStorage.getItem("ohlmstoken"),
    studentname: this.studentname,
    studentid: this.studentid,
    firstca: first,
    secondca: second,
    thirdca: 0,
    TTCA: TTCA,
    examScore: exam,
    totalscores: total,
    sessions: this.sessions,
    terms: this.terms,
    cmbSubjects: subjects,
    classes: this.class,
    schooltype: this.center
  };

  this.loader =true;
  this.apiservices.InsertScores(payload).subscribe({
      next:(d)=>{
        this.loader=false;        
        this.toastr.success(subjects +" Record Saved Successfully!");
        this.GetScore();
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        this.apiservices.safeError(err.error.Message);
        console.log(err);
      }
  });

}


CompleteRecords(){
let payload = {
    token: localStorage.getItem("ohlmstoken"),
    studentname: this.studentname,
    studentid: this.studentid,   
    sessions: this.sessions,
    terms: this.terms,
    Class: this.class,
    Center: this.center
  };

  this.loader =true;
  this.apiservices.CompleteRecords(payload).subscribe({
      next:(d)=>{
        this.loader=false;        
        this.toastr.success("Record Compeleted Successfully!");
        this.GetScore();
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        this.apiservices.safeError(err.error.Message);
        console.log(err);
      }
  });

}



UpdateComment(a1:any,a2:any,a3:any,a4:any,a5:any,a6:any,a7:any,a8:any,a9:any,a10:any,a11:any,a12:any,a14:any,a15:any){

  const first = Number(a14 || '0') ;
  const second = Number(a15 || '0');

  const total = first + second;

  let payload = {
    token: localStorage.getItem("ohlmstoken"),
    StudentId: this.studentid,
    Sessions: this.sessions,
    Terms: this.terms,
    Class :  this.class,
    Conducts :  a1,
    Assignment : a2,
    Participation : a3,
    Timing : a4,
    Independently: a5,
    TakingCare: a6,
    Regularity: a7,
    Cleanliness : a8,
    Completion: a9,
    Puntualiaty: a10,
    Instructions:a11,
    ClassRemark:a12,
    HeadRemark: '',
    Resumptiondate  : this.info[0].NextTermDate,
    Nexttermfee : a14,
    otherfee : a15,
    TotalFee : total
  };

  this.loader =true;
  this.apiservices.Comments(payload).subscribe({
      next:(d)=>{
        this.loader=false;        
        this.toastr.success("Record Saved Successfully!");
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        this.apiservices.safeError(err.error.Message);
        console.log(err);
      }
  });

}


}
