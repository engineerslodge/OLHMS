import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-system-health',
  templateUrl: './system-health.component.html',
  styleUrls: ['./system-health.component.css']
})
export class SystemHealthComponent {

  loader:boolean=false;
  class:any;
  name:any;
  email:any;
  constructor( private apiservices :TeacherServicesService, private toastr : ToastrService){}
  
  ngOnInit(){
  this.class ="";
  this.name  =localStorage.getItem("adminname");
  this.email = localStorage.getItem("email");
    this.GetPromotions();
}
  
info:any=[];
GetPromotions(){
this.loader=true;
this.apiservices.GetHealthCheck(localStorage.getItem("ohlmstoken")).subscribe({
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

  
}
