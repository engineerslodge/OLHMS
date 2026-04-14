import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-submission',
  templateUrl: './submission.component.html',
  styleUrls: ['./submission.component.css']
})
export class SubmissionComponent {

  loader:boolean =false;
  loader2:boolean =false;
  name:any;
  email:any;
  class:any;
  center:any;
  info:any=[];
 studentid:any; 
  constructor( private apiservices :ApiservicesService, private toastr : ToastrService, private route : ActivatedRoute){}
  
  
    ngOnInit() {
      this.name  = localStorage.getItem("teachername");
      this.email = localStorage.getItem("email");
      this.class = localStorage.getItem("assignedclass");
      this.center = localStorage.getItem("center");      

        this.route.queryParamMap.subscribe(params => {
        const id = params.get('Details');  // note: case-sensitive key 'Id'
        const name = params.get('name');
        const classes = params.get('Class');
        if (id) {
          this.studentid =id;
          this.Gets(this.studentid);
        }

      });
    }


    info3:any=[];

Gets(AssignmentTitle:any){
  this.loader =true;
  this.apiservices.GetSubmission(localStorage.getItem("ohlmstoken"),"teacher", AssignmentTitle).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.info3 =d;      
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
        this.toastr.error(err.error.Message);
        console.log(err);
      }
    });
}

datas:any=[];
look(data:any){
this.datas=data;
}

Upload(Score:any,grade:any){

  if(!Score && !grade ){
    this.toastr.error("Enter a value ");
    return;
  }
  
 this.loader2 =true;
  this.apiservices.GradeReport(localStorage.getItem("ohlmstoken"),Score, grade, this.datas.Id).subscribe({
      next:(d)=>{
        this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader2=false;
        this.info3 =d;      
        this.Gets(this.studentid);
      },
      error:(err)=>{
        this.loader2=false;
        this.toastr.error("Erorr Occurred While saving");
        this.toastr.error(err.error.Message);
        console.log(err);
      }
    });
}


}
