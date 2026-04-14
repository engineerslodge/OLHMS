import { HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-academic-setup',
  templateUrl: './academic-setup.component.html',
  styleUrls: ['./academic-setup.component.css']
})
export class AcademicSetupComponent {
loader:boolean=false;
name :any;
email:any;

constructor( private apiservices :ApiservicesService, private toastr : ToastrService){}


ngOnInit() {
  console.log("ngOnInit running...");
  this.name  = localStorage.getItem("adminname");
  this.email = localStorage.getItem("email");
  this.GetSessionData();
  this.GetTermData();
  this.GetAcademicSetup();
}



dataterm:any=[];
GetTermData(){
  this.loader=true;
 this.apiservices.GetTerm(localStorage.getItem("ohlmstoken")).subscribe({
 next:(d)=>{
        this.loader=false;
        this.dataterm=d;
        this.loader=false;
},
error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });
}


yeardata:any=[];
GetSessionData(){
  this.loader=true;
 this.apiservices.GetYear(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.yeardata=d;   
        this.GetAcademicSetup(); 
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });
}


InsertTerm(name:any){

  if(name === ""){
    this.apiservices.safeError("Please Select A Term");
    return;
  }

  this.loader=true;
  let payload = {
    Name : name,
    token :  localStorage.getItem("ohlmstoken")
  }
    this.apiservices.InsertTerm(payload).subscribe({
      next:(d)=>{
        this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
          this.GetSessionData();
          this.GetTermData();
          this.GetAcademicSetup(); 

      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });

}

info:any=[];

GetAcademicSetup(){
  this.loader =true;
this.apiservices.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.info =d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}

InsertSettings(name:any,num:any){

  if(name === "" || num === ""){
    this.apiservices.safeError("Please provide all information");
    return;
  }

  this.loader=true;
  let payload = {    
    token :  localStorage.getItem("ohlmstoken"),
    Term : this.info[0]?.SectionName,
    Session : this.info[0]?.SessionName,
    resumptiondate : name,
    NofTimesSchoolOpened : num,
    Newsletter : ''
  }
    this.apiservices.InsertSettings(payload).subscribe({
      next:(d)=>{
        this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
          this.GetSessionData();
          this.GetTermData();
          this.GetAcademicSetup(); 

      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });

}

  selectedFile: any | undefined;
      imageurl:any;
    
      onFileSelected(event: any) {
        this.selectedFile = event.target.files[0];
      }

UploadNewsLetter(){

  this.loader=true;

  // Prepare form data for image upload
  const formData2 = new FormData();
  formData2.append('image', this.selectedFile);

  this.apiservices.SaveVideo(formData2).subscribe({
    next: (event: any) => {
      if (event.type === HttpEventType.UploadProgress) {
        // Upload progress handling (optional UI update)
        const progress = Math.round((100 * event.loaded) / event.total);
        console.log(`Upload progress: ${progress}%`);
      } else if (event.type === HttpEventType.Response) {
        // Image uploaded successfully
        this.imageurl = event.body;

  let payload = {    
    token :  localStorage.getItem("ohlmstoken"),
    Id : this.info[0]?.id,
    Newsletter : this.imageurl
  }
    this.apiservices.InsertSettings(payload).subscribe({
      next:(d)=>{
        this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;          
        this.GetAcademicSetup(); 
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });

 }
    },
    error: (err: any) => {
      this.loader = false;
      console.error(err);
      this.toastr.error("Image upload failed!");
    }
  });

}

DeleteSetup()
{
 this.loader=true;
 this.apiservices.DeleteSetup(localStorage.getItem("ohlmstoken"),this.info[0].SectionName,this.info[0].SessionName).subscribe({
      next:(d)=>{
        this.loader=false;
        this.GetAcademicSetup(); 
        this.toastr.success("Record Deleted!")
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });
}

ActiveTerm(id:any){
  this.loader=true;
  let payload = {
    Id: id,
    isActive : '1',
    token :  localStorage.getItem("ohlmstoken")
  }
    this.apiservices.InsertTerm(payload).subscribe({
      next:(d)=>{
        this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
          this.GetSessionData();
          this.GetTermData();
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}


ActiveYear(id:any){
  this.loader=true;
  let payload = {
    Id: id,
    isActive : '1',
    token :  localStorage.getItem("ohlmstoken")
  }
    this.apiservices.InsertSessions(payload).subscribe({
      next:(d)=>{
        this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
          this.GetSessionData();      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });
}


InsertYear(name3:any){

  if(name3 === ""){
    this.apiservices.safeError("Please Select A Year");
    return;
  }
  
  this.loader=true;
  let payload = {
    Name : name3,
    token :  localStorage.getItem("ohlmstoken")
  }
    this.apiservices.InsertSessions(payload).subscribe({
      next:(d)=>{
        this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
          this.GetSessionData();
          this.GetTermData();
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
    });

}


}


