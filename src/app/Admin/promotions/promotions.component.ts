import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-promotions',
  templateUrl: './promotions.component.html',
  styleUrls: ['./promotions.component.css']
})
export class PromotionsComponent {

    loader:boolean=false;
    loader2:boolean=false;
    name :any;
    email:any;
    currentPage: number = 1;
    pageSize: number = 50;
  
constructor( private apiservices :ApiservicesService, private toastr : ToastrService, private teacherapi:TeacherServicesService){}
     
ngOnInit() {
  this.name  = localStorage.getItem("adminname");
  this.email = localStorage.getItem("email");
  this.GetPromotions();

  }
  


info:any=[];
GetPromotions(){
this.loader=true;
this.apiservices.GetPromotions(localStorage.getItem("ohlmstoken")).subscribe({
next:(d)=>{
this.loader=false;
this.info=d;
this.loader=false;
               // this.onInputChange();
},
error:(err)=>{
this.loader=false;
this.apiservices.safeError("Erorr Occurred While Fetching Data!");
//e.log(err);
}
});

}

schedule (prev:any, current:any,id:any){
      this.loader=true;

      let payload ={
        token : localStorage.getItem("ohlmstoken"),
        previous : prev,
        news : current,
        studentid : id
      };

      this.apiservices.schedule(payload).subscribe({
      next:(d)=>{
      this.loader=false;
      this.toastr.success("Promotion Scheduled and Awaiting Confirmation!")
      this.loader=false;
      },
      error:(err)=>{
      this.loader=false;
      this.apiservices.safeError("Erorr Occurred While Fetching Data!");
      //e.log(err);
      }
      });
}


promote(){
      this.loader=true;
      this.apiservices.finalpromotion(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.GetPromotions();
        this.toastr.success("Promotion Process Completed!");
        this.toastr.success("Congratulations!")
      },
      error:(err)=>{
      this.loader=false;
      this.apiservices.safeError("Erorr Occurred While Fetching Data!");
      this.toastr.error(err.error.Message);
      //e.log(err);
      }
      });
}



}
