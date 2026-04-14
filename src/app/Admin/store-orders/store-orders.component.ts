import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { StudentApiServicesService } from 'src/app/Shared/student-api-services.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-store-orders',
  templateUrl: './store-orders.component.html',
  styleUrls: ['./store-orders.component.css']
})
export class StoreOrdersComponent {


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
    this.apiservices.GetTrans(localStorage.getItem("ohlmstoken")).subscribe({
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
  
   onInputChange2(data: any) {
  if (data === "") {
    this.GetTrans();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input

  this.info2 = this.info2.filter((course: any) =>  
    course.CustomerName.toLowerCase().includes(search)
  );
}

  
}
  

