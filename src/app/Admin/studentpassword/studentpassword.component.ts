import { Component, ElementRef, ViewChild } from '@angular/core';
import * as html2pdf from 'html2pdf.js';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-studentpassword',
  templateUrl: './studentpassword.component.html',
  styleUrls: ['./studentpassword.component.css']
})
export class StudentpasswordComponent {

loader:boolean=false;
loader2:boolean=false;
name :any;
email:any;
@ViewChild('printSection', { static: false }) printSection!: ElementRef;

constructor( private apiservices :ApiservicesService, private toastr : ToastrService){}


ngOnInit() {
  this.name  = localStorage.getItem("adminname");
  this.email = localStorage.getItem("email"); 
  this.ParentList();
}


info:any=[];

ParentList(){

this.loader=true;
 this.apiservices.Password(localStorage.getItem("ohlmstoken")).subscribe({
 next:(d)=>{
        this.loader=false;
        this.info=d;
        this.loader=false;
},
error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });
}


studentid:any;
center: any;
  getid(data:any){
    this.studentid =data; 
  }


  Action(figure:any,action:any){

    if(action === ""){
      this.toastr.error("please provide details");
      return;
    }

    let payload = {
      token: localStorage.getItem("ohlmstoken"),
      figure : figure,
      action: action,
      studentid: this.studentid
    }
    this.loader2=true;
    this.loader=true;
      this.apiservices.Inactive(payload).subscribe({
      next:(d)=>{
              this.loader2=false;
              this.loader=false;
              this.toastr.success("Action Completed")
              this.ParentList();
      },
      error:(err)=>{
              this.loader=false;
              this.loader2=false;
              this.apiservices.safeError("Erorr Occurred While Fetching Data!");
              // console.log(err);
      }
    });
  }



downloadPDF(): void {
    const element = this.printSection.nativeElement;
    const options = {
      margin: [0.3, 0.5, 0.5, 0.5],
      filename: 'password-list.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'landscape' }
    };

   html2pdf().set(options).from(element).save();
}

 onInputChange2(data: any) {
  if (data === "") {
    this.ParentList();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input

  this.info = this.info.filter((course: any) =>  
    course.fullname.toLowerCase().includes(search) || course.email.toLowerCase().includes(search)
  );
}



}


