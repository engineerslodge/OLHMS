import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-sch-admission',
  templateUrl: './sch-admission.component.html',
  styleUrls: ['./sch-admission.component.css']
})
export class SchAdmissionComponent {

  loader:boolean=false;
  name :any;
  email:any;
  currentPage: number = 1;
  pageSize: number = 50;

  constructor( private apiservices :ApiservicesService, private toastr : ToastrService){}
   
  ngOnInit() {
  console.log("ngOnInit running...");
  this.name  = localStorage.getItem("adminname");
  this.email = localStorage.getItem("email");
  this.GetAllStudents();
  }
  
  info:any=[];
  admission:any=[];

  GetAllStudents(){
        this.loader=true;
        this.apiservices.GetAllStudents(localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.info=d;
                this.loader=false;
                this.onInputChange();
        },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                console.log(err);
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
    course.StudentEnrollType.toLowerCase().includes('admission')
  );
}


onInputChange(){    
    this.admission = this.info.filter((course: any) =>  // Explicitly declare the type here
        course.StudentEnrollType.toLowerCase().includes('admission')); 
        // console.log(this.admission);
  }

  DeleteStudent(id:any){
  this.loader=true;
        this.apiservices.DeleteStudent(id,localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.info=d;
                this.loader=false;
                this.onInputChange();
        },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                console.log(err);
              }
      });
  }

topaz(data: any) {
  this.admission = this.info.filter((course: any) => 
    course.StudentEnrollType?.toLowerCase().includes('admission') &&
    course.StudentStudyCenter?.toLowerCase().includes(data.toLowerCase())
  );
}

}
