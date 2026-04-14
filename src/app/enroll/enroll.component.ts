import { HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from '../Shared/apiservices.service';

@Component({
  selector: 'app-enroll',
  templateUrl: './enroll.component.html',
  styleUrls: ['./enroll.component.css']
})
export class EnrollComponent {
 loader = false;

constructor(private toastr: ToastrService, private apiservice:ApiservicesService) {}

ngOnInit(): void {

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
    this.apiservice.safeError("Please fill in all fields.");
    return;
  }

if (!this.selectedFile) {
      this.toastr.error('Please select a Profile Photo to upload.');
      return;
}

this.loader=true;
    const formData2 = new FormData();
    formData2.append('image', this.selectedFile);           
    this.apiservice.SaveVideo(formData2).subscribe({
      next: (event: any) => {
        if (event.type === HttpEventType.UploadProgress) {
          // Calculate and update the upload progress percentage
          const progress = Math.round((100 * event.loaded) / event.total);
          console.log(`Upload progress: ${progress}%`);
          this.loader=false;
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
  StudentEnrollType: "Admission", 
  StudentCurrentClass: enroll,
  IsActive: true, // Default true unless user deactivates
  StudentStudyCenter: center ,// Optional - depends on form
  ParentEmail :  parentemail
};

this.loader =true;
  this.apiservice.CreateStudent(payload).subscribe({
    next:(d)=>{
      this.loader=false;
      this.apiservice.safeSuccess("Admission Infomation Submitted!");
      this.apiservice.safeSuccess("We appreciate your enrollment—our team will reach out to you as soon as possible.");
    },
    error:(err)=>{
      this.loader=false;
      this.apiservice.safeError("Error Occurred!, Check Details or Try Again");
    }
  });

  } 
},
    error:(err:any)=>{
      this.loader =false;
      console.log(err);
    }});

}
   

}


