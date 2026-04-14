import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { StudentApiServicesService } from 'src/app/Shared/student-api-services.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-report-cards',
  templateUrl: './report-cards.component.html',
  styleUrls: ['./report-cards.component.css']
})
export class ReportCardsComponent {
loader:boolean=false;
loader2:boolean =false;
days:any;
class:any;
center:any;
studentid:any;
name:any;
constructor(private teacherapi:TeacherServicesService, private toastr:ToastrService, private studentapi : StudentApiServicesService){}

ngOnInit(){
  this.name = sessionStorage.getItem("studentname");
  this.studentid =  sessionStorage.getItem("studentusername");
  this.class=sessionStorage.getItem("class");
  this.center =sessionStorage.getItem("center");
  this.GetReportCard();
}

info:any=[];
GetReportCard(){
  this.loader =true;
  this.studentapi.GetReportCard(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.info =d;
      },
      error:(err)=>{
        this.loader=false;
        this.teacherapi.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}


smart(term:any,session:any){
  sessionStorage.setItem("smart1", term);
  sessionStorage.setItem("smart2", session);
}




}
