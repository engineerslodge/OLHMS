import { HttpEventType } from '@angular/common/http';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import * as html2pdf from 'html2pdf.js';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-details-profile',
  templateUrl: './details-profile.component.html',
  styleUrls: ['./details-profile.component.css']
})
export class DetailsProfileComponent {
  loader:boolean=false;
    loader2:boolean=false;
  @ViewChild('printSection', { static: false }) printSection!: ElementRef;

  name :any;
  email:any;
  currentPage: number = 1;
  pageSize: number = 50;
  params:any;
  constructor(private apiservices :ApiservicesService, private teacherapi :TeacherServicesService, private toastr : ToastrService, private route:ActivatedRoute){}
   
  ngOnInit() {
  // //console.log("ngOnInit running...");
  this.name  = localStorage.getItem("adminname");
  this.email = localStorage.getItem("email");

   this.route.queryParams.subscribe(params => {
        const ref = params['ref'];  
        this.params = ref;
        this.GetAllStudents(this.params);
      });  
    
    this.GetInvoicesBill();
    this.GetAcademicSetup();
   
  }


Info:any=[];

  GetAllStudents(data:any){
        this.loader=true;
        this.apiservices.GetRegisterByID(localStorage.getItem("ohlmstoken"),data).subscribe({
        next:(d)=>{
                this.loader=false;
                this.Info=d;
                //console.log(this.Info)
                this.loader=false;     
                this.tobase64(this.Info[0].PassportUrl);                     
        },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                //console.log(err);
        }
    });
}


Update(enroll:any,status:any,study:any, ClassR:any){

  let student = this.Info[0];

let payload = {
  Id: student.Id,
  FullName: student.FullName,
  Sex: student.Sex,
  DateOfBirth: student.DateOfBirth,
  StateOfOrigin: student.StateOfOrigin,
  Nationality: student.Nationality,
  FatherName: student.FatherName,
  FatherMobile: student.FatherMobile,
  MotherName: student.MotherName,
  MotherMobile: student.MotherMobile,
  Address: student.Address,
  PreviousSchool: student.PreviousSchool,
  PreviousClass: student.PreviousClass,
  EmergencyContactName: student.EmergencyContactName,
  EmergencyContactPhone: student.EmergencyContactPhone,
  EmergencyContactRelationship: student.EmergencyContactRelationship,
  HealthMatters: student.HealthMatters,
  DisabilityDescription: student.DisabilityDescription,
  StudentEnrollType: enroll, // override or keep as is
  IsActive: status,
  StudentStudyCenter: study,
  ParentEmail : student.ParentEmail,
  StudentCurrentClass : ClassR
};

this.loader2 =true;
  this.apiservices.UpdateStudentProfile(payload).subscribe({
    next:(d)=>{
      this.loader2=false;
      this.apiservices.safeSuccess("Student Infomation Submitted!");
      this.GetAllStudents(this.params);
    },
    error:(err)=>{
      this.loader2=false;
      this.apiservices.safeError("Error Occurred!, Check Details or Try Again");
    }
  });

} 


info2:any=[];
GetAcademicSetup(){
  this.loader =true;
  this.apiservices.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
        this.loader=false;
        this.info2 =d;
        let terms = this.info2[0].SectionName;
        let sessions = this.info2[0].SessionName;
        this.GetLearningActivity(terms,sessions);
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        //.log(err);
      }
    });
}


infos:any=[];
GetLearningActivity(term:any,session:any){
 this.loader =true;
  this.teacherapi.GetLearningActivity(this.params,localStorage.getItem("ohlmstoken"),this.Info[0].StudentCurrentClass ,term,session).subscribe({
      next:(d)=>{
        this.loader=false;
        this.infos =d;  
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
      }
  });
}



bills:any=[];
GetInvoicesBill(){
 this.loader =true;
  this.teacherapi.GetInvoicesBill(this.params,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.bills =d;  
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
      }
  });
}


passportImage: any = '';  // This will hold the base64 string


downloadPDF(): void {
    const element = this.printSection.nativeElement;
    const options = {
      margin: [0.2, 0.5, 0.5, 0.5],
      filename: 'student-profile.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

   html2pdf().set(options).from(element).save();
}


tobase64(url:any){
 this.loader =true;
  this.teacherapi.toBase64(url).subscribe({
      next:(d)=>{
        this.loader=false;
        this.passportImage =d;  
        //.log(d); 
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        //.log(err);
      }
  });
}



selectedFile: any | undefined;
imageurl:any;

onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
}


upload(){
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
                //console.log(`Upload progress: ${progress}%`);
                // this.loader2=false;
                // Update your progress bar or any UI element accordingly
              } else if (event.type === HttpEventType.Response) {
                this.imageurl = event.body;    
                this.loader2=true;
                this.loader=true;
                let pay = {
                  token :  localStorage.getItem("ohlmstoken"),
                  photo : this.imageurl,
                  studentid : this.Info[0].StudentUsername 
                }                
                this.apiservices.UpdatePhoto(pay).subscribe({
                  next:(d:any)=>{
                    this.loader=false;
                    this.loader2=false;
                    this.toastr.success("Upload Successful");
                    this.route.queryParams.subscribe(params => {
                      const ref = params['ref'];  
                      this.params = ref;
                      this.GetAllStudents(this.params);
                    });  
    
                  },
                  error:(err:any)=>{
                    this.loader=false;
                    this.loader2=false;
                    this.toastr.error(err.error.Message);
                  }
                });
              }
              
            },

            error:(err:any)=>{
              this.loader2 =false;
              this.toastr.error("An error Occurred while uploading photo");
            }
          });
      }
              


}

