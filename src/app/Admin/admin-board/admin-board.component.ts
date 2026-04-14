import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-admin-board',
  templateUrl: './admin-board.component.html',
  styleUrls: ['./admin-board.component.css']
})
export class AdminBoardComponent {
name :any;
email:any;
loader:boolean=false;

constructor( private apiservices :ApiservicesService, private toastr : ToastrService){}

ngOnInit(){
  this.name  =localStorage.getItem("adminname");
  this.email = localStorage.getItem("email");
    this.GetAcademicSetup();
    this.GetCenterMetrics();
    this.DashboardMetrics();
    this.GetAllAnnouncements();
}

info:any=[];

metrics2:any=[];
 GetCenterMetrics(){
  this.loader=true;
        this.apiservices.GetCenterMetrics(localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.metrics2=d;
                this.loader=false;
            },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                console.log(err);
              }
      });
  }


  lists:any=[];
 DashboardMetrics(){
  this.loader=true;
        this.apiservices.DashboardMetrics(localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.lists=d;
                this.loader=false;
            },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                console.log(err);
              }
      });
  }


GetAcademicSetup(){
  this.loader =true;
  this.apiservices.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.info =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}



annoucer:any=[];
GetAllAnnouncements(){
        this.loader=true;
        this.apiservices.GetAllAnnouncements(localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.annoucer =d;
                this.loader=false;              
        },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                console.log(err);
              }
          });
  }


}
