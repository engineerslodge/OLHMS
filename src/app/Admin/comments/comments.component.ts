import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-comments',
  templateUrl: './comments.component.html',
  styleUrls: ['./comments.component.css']
})
export class CommentsComponent {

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
  this.GetAllStudents();

  }
  
  info:any=[];
  admission:any=[];

  GetAllStudents(){
        this.loader=true;
        this.apiservices.GetComemnts(localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.admission=d;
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

    get totalItems(): number {
    return this.admission.length;
  }
  
  onPageChange(page: number): void {
    this.currentPage = page;
  }

 onInputChange2(data: any) {
  if (data === "") {
    this.GetAllStudents();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input

  this.admission = this.info.filter((course: any) =>  
    course.full_name.toLowerCase().includes(search) &&
    course.StudentEnrollType.toLowerCase().includes('student')
  );
}


// onInputChange(){    
//     this.admission = this.info.filter((course: any) =>  // Explicitly declare the type here
//         course.StudentEnrollType.toLowerCase().includes('student')); 
// }

topaz(data: any) {
  this.admission = this.info.filter((course: any) => 
    course.StudentEnrollType?.toLowerCase().includes('student') &&
    course.StudentStudyCenter?.toLowerCase().includes(data.toLowerCase())
  );
}

Id:any;

getID(data:any){
this.Id = data;
}

UpdateComments(comments:any){
if(comments === ""){
  this.toastr.error("Please Provide a Comment ");
  return;
}

   this.loader=true;
        this.teacherapi.UpdateComments(localStorage.getItem("ohlmstoken"),this.Id,comments,this.name).subscribe({
        next:(d)=>{
                this.loader=false;
                this.toastr.success("Successfully Updated!");
        },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                //e.log(err);
        }
  });
}

}
