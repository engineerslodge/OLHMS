import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-teachers',
  templateUrl: './teachers.component.html',
  styleUrls: ['./teachers.component.css']
})
export class TeachersComponent {
loader:boolean =false;
loader2:boolean =false;
name:any;
email:any;
teachers:any=[];
currentPage: number = 1;
pageSize: number = 50;

constructor( private apiservices :ApiservicesService, private toastr : ToastrService){}


ngOnInit() {

    this.name  = localStorage.getItem("adminname");
    this.email = localStorage.getItem("email");
    this.GetStaffAccount();
  }


  Create(name:any,email:any,password:any,type:any,classes:any){

    if(name === "" && email === "" && password === "" && type === "" && classes === "")
    {
      this.toastr.error("Please Provide all Information");
      return;
    }

    this.loader2 =true;
    let payload = { 
      token : localStorage.getItem("ohlmstoken"),
      FullName  : name,
      Email :  email,
      Password : password,
      Center : type,
      Class :classes
    }
     this.apiservices.CreateStaffLogin(payload).subscribe({
        next:(d)=>{
        this.loader2=false;
        this.toastr.success("Account Creation Successful!")
        this.GetStaffAccount();
        },
        error:(err)=>{
         this.loader2=false;
         this.toastr.error("Erorr Occurred While Fetching Data!");
                console.log(err);
              }
          });
  }

  info:any=[];
  admission:any=[];
  GetStaffAccount(){
    this.loader=true;
     this.apiservices.GetStaffAccount(localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
        this.loader=false;
        this.info =d;   
        this.admission =d;
        console.log(d);
        },
        error:(err)=>{
         this.loader=false;
         this.toastr.error("Erorr Occurred While Fetching Data!");
                console.log(err);
              }
    });
  }


    DeleteStaff(Id:any){
    this.loader=true;
     this.apiservices.DeleteStaff(localStorage.getItem("ohlmstoken"),Id).subscribe({
        next:(d)=>{
        this.loader2=false;
        this.toastr.success("Record Deleted Successfully!")
          this.GetStaffAccount();
        },
        error:(err)=>{
         this.loader2=false;
         this.toastr.error("Erorr Occurred While Fetching Data!");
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
    this.GetStaffAccount();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input

  this.admission = this.info.filter((course: any) =>  
    course.fullname.toLowerCase().includes(search) &&
    course.Email.toLowerCase().includes(search)
  );
}

onInputChange(){    
    this.admission = this.info.filter((course: any) =>  // Explicitly declare the type here
        course.Center.toLowerCase().includes('teacher')); 
}


topaz(data: any) {
  this.admission = this.info.filter((course: any) => 
    course.Center?.toLowerCase().includes(data.toLowerCase())
  );
}



}
