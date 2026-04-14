import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { StudentApiServicesService } from 'src/app/Shared/student-api-services.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.css']
})
export class TransactionsComponent {

loader:boolean=false;
loader2:boolean =false;
name:any;

constructor(private apiservices:ApiservicesService, private api : TeacherServicesService, private teacherapi:TeacherServicesService, private toastr:ToastrService, private studentapi : StudentApiServicesService){}

info2:any=[];

ngOnInit(){
  this.GetTrans();
}

GetTrans(){
 this.loader =true;
  this.studentapi.GetTrans(localStorage.getItem("ohlmstoken"),sessionStorage.getItem("studentusername")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.info2 =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}



}
