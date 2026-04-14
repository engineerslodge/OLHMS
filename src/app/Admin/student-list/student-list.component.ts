import { HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent {

  loader:boolean=false;
  loader2:boolean=false;
  name :any;
  email:any;
  currentPage: number = 1;
  pageSize: number = 50;

  constructor( private apiservices :ApiservicesService, private toastr : ToastrService){}
   
  ngOnInit() {
  this.name  = localStorage.getItem("adminname");
  this.email = localStorage.getItem("email");
  this.GetAllStudents();
  this.GetClass();
  this.GetCenterMetrics();
  }
  
  extract(){

  }


  info:any=[];
  admission:any=[];
parent:any; phone:any;
  GetAllStudents(){
        this.loader=true;
        this.apiservices.GetAllStudents(localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.info=d;
                this.loader=false;
                this.onInputChange();

                const parentEmails: string[] = d
                      .map((x: any) => x.parentemail)
                      .filter(Boolean)
                      .flatMap((e: string) => e.split(',').map(v => v.trim()));

                       const phonenos: string[] = d
                      .map((x: any) => x.father_mobile)
                      .filter(Boolean)
                      .flatMap((e: string) => e.split(',').map(v => v.trim()));

                this.parent = parentEmails;  this.phone = phonenos;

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
    course.StudentEnrollType.toLowerCase().includes('student')
  );
}


onInputChange(){    
    this.admission = this.info.filter((course: any) =>  // Explicitly declare the type here
        course.StudentEnrollType.toLowerCase().includes('student')); 
}

topaz(data: any) {
  this.admission = this.info.filter((course: any) => 
    course.StudentEnrollType?.toLowerCase().includes('student') &&
    course.StudentStudyCenter?.toLowerCase().includes(data.toLowerCase())
  );
}


selectedFile: any | undefined;
imageurl:any;

onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
}

submit(
    fullname: any, gender: any, dob: any, origin: any, nationality: any,
    fname: any, fmobile: any, mname: any, mmobie: any, residentaddress: any,
    pschoo: any, classes: any, emergencyname: any, emergencyphne: any, relationship: any,
    health: any, disability: any, signature: any, enroll:any, center:any, parentemail:any
  ) {
    const values = [
      fullname, gender, dob, origin, nationality,
      fname, fmobile, mname, mmobie, residentaddress,
      pschoo, classes, emergencyname, emergencyphne, relationship,
      health, disability, signature, enroll , center, parentemail
    ];
  
    const hasEmpty = values.some(value => value === null || value === undefined || value === '');
  
    if (hasEmpty) {
      this.apiservices.safeError("Please fill in all fields.");
      return;
    }
  
  if (!this.selectedFile) {
        this.toastr.error('Please select a Profile Photo to upload.');
        return;
  }
  
  this.loader2=true;
      const formData2 = new FormData();
      formData2.append('image', this.selectedFile);           
      this.apiservices.SaveVideo(formData2).subscribe({
        next: (event: any) => {
          if (event.type === HttpEventType.UploadProgress) {
            // Calculate and update the upload progress percentage
            const progress = Math.round((100 * event.loaded) / event.total);
            console.log(`Upload progress: ${progress}%`);
            this.loader2=false;
            // Update your progress bar or any UI element accordingly
          } else if (event.type === HttpEventType.Response) {
            this.imageurl = event.body;               
    let payload = {
    FullName: fullname,
    Sex: gender,
    DateOfBirth: dob,
    StateOfOrigin: origin,
    Nationality: nationality,
    FatherName: fname,
    FatherMobile: fmobile,
    MotherName: mname,
    MotherMobile: mmobie,
    Address: residentaddress,
    PreviousSchool: pschoo,
    PreviousClass: classes,
    EmergencyContactName: emergencyname,
    EmergencyContactPhone: emergencyphne,
    EmergencyContactRelationship: relationship,
    HealthMatters: health,
    DisabilityDescription: disability,
    PassportUrl:  this.imageurl, // Assign this if available via file upload
    DeclarationSignature: signature,
    StudentEnrollType: "Student", 
    StudentCurrentClass: enroll,
    IsActive: true, // Default true unless user deactivates
    StudentStudyCenter: center,
    ParentEmail : parentemail // Optional - depends on form
  };
  
  this.loader =true;
  this.loader2=true;
    this.apiservices.CreateStudent(payload).subscribe({
      next:(d)=>{
        this.loader2=false;
        this.loader=false;
        this.apiservices.safeSuccess("Admission Infomation Submitted!");
        this.apiservices.safeSuccess("We appreciate your enrollment—our team will reach out to you as soon as possible.");
        this.GetAllStudents();
      },
      error:(err)=>{
        this.loader2=false;
        this.loader=false;
        this.apiservices.safeError("Error Occurred!, Check Details or Try Again");
        this.toastr.error(err.error.Message);
      }
    });
  
    } 
  },
      error:(err:any)=>{
        this.loader2 =false;
        this.loader =false;
        // console.log(err);
      }});
}
     
metrics:any=[];
GetClass(){
  this.loader=true;
        this.apiservices.GetClassMetrics(localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.metrics=d;
                this.loader=false;
            },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                console.log(err);
              }
      });
  }
  
metrics2:any=[];
 GetCenterMetrics(){
  this.loader=true;
        this.apiservices.GetCenterMetrics(localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.metrics2=d;
                this.loader=false;
            },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                console.log(err);
              }
      });
  }
  

 DeleteStudent(id:any){
  this.loader=true;
        this.apiservices.DeleteStudent(id,localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.toastr.success("Record Deleted!");              
                this.GetAllStudents();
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
CreateAnnouncement(title:any,expires:any,content:any){

    if(title === "" && expires === "" ){
      this.toastr.error("Please Input all Informations");
      return;
    }

      let payload ={
      token : localStorage.getItem("ohlmstoken"),
      Title : title,
      Content :  content,
      MessageTo : this.studentid,
      ExpiresDate : expires,
      SchoolType: this.center,
      Attachments : ''
    }  
    this.loader2=true;
    this.apiservices.CreateAnnouncement(payload).subscribe({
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
 


}
