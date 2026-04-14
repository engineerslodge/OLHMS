import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { StudentApiServicesService } from 'src/app/Shared/student-api-services.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-quick-test',
  templateUrl: './quick-test.component.html',
  styleUrls: ['./quick-test.component.css']
})
export class QuickTestComponent {
loader:boolean=false;

studentid:any;
class:any;
constructor(private adminapi:StudentApiServicesService,  private apiservices :TeacherServicesService, private toastr : ToastrService, private route : ActivatedRoute){}

ngOnInit(){
  this.studentid = sessionStorage.getItem("studentusername");
  this.class = sessionStorage.getItem("class");

  this.getImportinvoiceBill();

}


info:any=[];
getImportinvoiceBill(){
 this.loader =true;
  this.adminapi.GetRandomCourses(localStorage.getItem("ohlmstoken"),this.class).subscribe({
      next:(d)=>{
        this.loader=false;
        this.info =d;  
         
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
      }
  });
}


onInputChange(data:any){

    if(data === ""){
      this.getImportinvoiceBill();
    }
  const search = data.toLowerCase(); // Normalize the input
  this.info = this.info.filter((course: any) =>  
    course.Subject.toLowerCase().includes(search) || course.Topic.toLowerCase().includes(search)
  );

}



}
