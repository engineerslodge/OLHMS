import { Component, ElementRef, ViewChild } from '@angular/core';
import * as html2pdf from 'html2pdf.js';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-parent-list',
  templateUrl: './parent-list.component.html',
  styleUrls: ['./parent-list.component.css']
})
export class ParentListComponent {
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
 this.apiservices.ParentList(localStorage.getItem("ohlmstoken")).subscribe({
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
  getid(data:any,center:any){
    this.studentid =data;
    this.center = center;
  }



     url:any ='';
CreateAnnouncement(title:any,content:any){

     if (!title || !content) {
    this.toastr.error("Please input all information");
    return;
  }
      let msg =  "Dear " + this.center +", <br>"+content;
    
    this.loader2=true;
    this.apiservices.SendEmail(this.studentid,msg,title).subscribe({
        next:(d)=>{
                this.loader2=false;
              //  this.Getannocementdetails();
               this.toastr.success("Action Completed!");           
        },
        error:(err)=>{
                this.loader2=false;
                this.apiservices.safeError("Erorr Occurred While Completing Data Records!");
       }
    });
}


downloadPDF(): void {
    const element = this.printSection.nativeElement;
    const options = {
      margin: [0.2, 0.5, 0.5, 0.5],
      filename: 'student-profile.pdf',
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
    course.full_name.toLowerCase().includes(search) || course.father_name.toLowerCase().includes(search)
  );
}



}
