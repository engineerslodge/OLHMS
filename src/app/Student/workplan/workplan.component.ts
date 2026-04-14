import { HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { EditorConfig, ST_BUTTONS } from 'ngx-simple-text-editor';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-workplan',
  templateUrl: './workplan.component.html',
  styleUrls: ['./workplan.component.css']
})
export class WorkplanComponent {

 loader:boolean =false;
   loader2:boolean=false;
    name:any;
    email:any;
    class:any;
    center:any;

    html : String = '';
      editorContent : string =''; 
      safeEditorContent: SafeHtml ='';
    
      config: EditorConfig = {
        placeholder: 'Type something...',
        buttons: ST_BUTTONS,
      };
      
    constructor( private apiservices :TeacherServicesService, private toastr : ToastrService){}
    
      ngOnInit() {
        this.name  = localStorage.getItem("studentname");
        this.email = localStorage.getItem("email");
        this.class = sessionStorage.getItem("class");
        this.center = sessionStorage.getItem("center");
        // this.GetSubjects();
        this.GetAcademicSetup();
        this.GetCourseInfo();
      }

      info:any=[];
  
GetAcademicSetup(){
  this.loader =true;
  this.apiservices.GetAcademicSetup(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        // this.apiservices.safeSuccess("Record Saved Successfully!");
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

// subjects:any=[];
// GetSubjects(){
//  this.loader =true;
//   this.apiservices.GetSubjects(localStorage.getItem("ohlmstoken")).subscribe({
//       next:(d)=>{
//         this.loader=false;
//         this.subjects =d;
//       },
//       error:(err)=>{
//         this.loader=false;
//         this.apiservices.safeError("Erorr Occurred While saving");
//         console.log(err);
//       }
//   });
// }

courseinfo:any=[];
GetCourseInfo() {
  this.class= sessionStorage.getItem("class");
  this.loader = true;
  this.apiservices.GetCourseInfo(localStorage.getItem("ohlmstoken"), sessionStorage.getItem("class"))
    .subscribe({
      next: (d: any[]) => {
        this.loader = false;
        this.courseinfo = d.map((course, index) => {
          // Assign a color once per course
          return { ...course, color: this.colors[index % this.colors.length] };
        });

      },
      error: (err) => {
        this.loader = false;
        this.apiservices.safeError("Error occurred while fetching courses");
        console.log(err);
      }
    });
}


GetCourseInfo2(term:any) {
  this.loader = true;
  this.apiservices.GetCourseInfo2(localStorage.getItem("ohlmstoken"), this.class,term)
    .subscribe({
      next: (d: any[]) => {
        this.loader = false;
        this.courseinfo = d.map((course, index) => {
          // Assign a color once per course
          return { ...course, color: this.colors[index % this.colors.length] };
        });
      },
      error: (err) => {
        this.loader = false;
        this.apiservices.safeError("Error occurred while fetching courses");
        console.log(err);
      }
    });
}



selectedTerm: string = ''; // bind selected value

  // Triggered when user selects a term
  onTermChange(event: any) {
    // this.toastr.error('Selected Term:', this.selectedTerm);
    this.GetCourseInfo2(this.selectedTerm);
  }

selectedFile: any | undefined;
imageurl:any;

onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
}

url:any ='';
PostCourse(subject:any,type:any){

    if(subject === "" && type === "" ){
      this.toastr.error("Please Input all Informations");
      return;
    }

    if (this.selectedFile) {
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
          
           let payload ={
                      token : localStorage.getItem("ohlmstoken"),
                      Subject : subject,
                      Topic :  '',
                      Type : type,
                      description : this.editorContent,
                      imageurl: this.imageurl,
                      Class : this.class
              }  
            this.loader2=true;
            this.apiservices.PostCourse(payload).subscribe({
                next:(d)=>{
                        this.loader2=false;
                        this.toastr.success("Action Completed!");      
                       this.GetCourseListing();
                       this.GetCourseInfo();
     
                },
                error:(err)=>{
                        this.loader2=false;
                         this.apiservices.safeError(err.error.Message);
                        this.apiservices.safeError("Erorr Occurred While Completing Data Records!");
              }
          });
      }
    },
    error:(err:any)=>{
      this.loader2 =false;
      console.log(err);
    }});
  }
}



 colors = [
  '#FF6B6B', // Soft Red
  '#FF8E53', // Orange
  '#FFD93D', // Yellow-Gold
  '#6BCB77', // Soft Green
  '#4D96FF', // Sky Blue
  '#29B6F6', // Bright Blue
  '#9575CD', // Soft Purple
  '#BA68C8', // Candy Purple
  '#F06292', // Pink
  '#4DB6AC', // Aqua
  '#AED581', // Light Green
  '#FFC107', // Amber
  '#FF7043', // Coral Orange
  '#FF4081', // Medium Pink
  '#00ACC1', // Teal
  '#7E57C2', // Medium Purple
  '#66BB6A', // Green
  '#FFB74D', // Light Orange
  '#29B6F6', // Light Blue
  '#D81B60'  // Deep Pink
];

usedColors: string[] = [];

getRandomColor(): string {
  // Reset used colors if all colors have been used
  if (this.usedColors.length === this.colors.length) {
    this.usedColors = [];
  }

  let color;
  do {
    color = this.colors[Math.floor(Math.random() * this.colors.length)];
  } while (this.usedColors.includes(color));

  this.usedColors.push(color);
  return color;
}

    
course:any=[];
infos:any=[];
GetCourseListing(){
 this.loader =true;
  this.apiservices.GetCourseListing(localStorage.getItem("ohlmstoken"),this.class).subscribe({
      next:(d)=>{
        this.loader=false;
        this.course =d;
        this.infos=d;
      },
      error:(err)=>{
        this.loader=false;
        this.apiservices.safeError("Erorr Occurred While saving");
        console.log(err);
      }
  });
}


 onInputChange2(data: any) {
  if (data === "") {
    this.GetCourseListing();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input
  this.course = this.course.filter((course: any) =>  
    course.Topic.toLowerCase().includes(search)  || course.Subject.toLowerCase().includes(search)
  );
}

onCourseClick(itm: string) {
  const keyword = itm.toLowerCase();
  this.course = this.infos.filter((course: any) =>
    course.Subject.toLowerCase().includes(keyword)
  );
}


deletion:any;

dele(id:any){
this.deletion =id;
}


DeleteCourse(){
 this.loader2 =true;
  this.apiservices.DeleteCourse(this.deletion,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader2=false;
        this.GetCourseListing();
        this.toastr.success("Action Completed !")
      },
      error:(err)=>{
        this.loader2=false;
        this.toastr.error("Erorr Occurred While Deleting!");
        console.log(err);
      }
  });
}



}


