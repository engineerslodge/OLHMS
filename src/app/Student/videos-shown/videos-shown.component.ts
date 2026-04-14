import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { StudentApiServicesService } from 'src/app/Shared/student-api-services.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';

@Component({
  selector: 'app-videos-shown',
  templateUrl: './videos-shown.component.html',
  styleUrls: ['./videos-shown.component.css']
})
export class VideosShownComponent {
loader:boolean =false;


constructor( private route : ActivatedRoute, private apiservices :StudentApiServicesService, private toastr : ToastrService,private sanitizer: DomSanitizer){}

ngOnInit(){
  this.GetQuestion();
}

 videoUrl: string = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";
currentVideoUrl: SafeResourceUrl | null = null;

 openVideoModal(videoUrl: string): void {
  this.currentVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(videoUrl);
}


  closeVideoModal() {
    this.currentVideoUrl = ""; // Stops the video
  }


sanitizeHtml(htmlContent: string): SafeHtml {
  return this.sanitizer.bypassSecurityTrustHtml(htmlContent);
}

info:any=[];

GetQuestion(){
  this.loader=true;
  this.apiservices.GetVideos(localStorage.getItem("ohlmstoken")).subscribe({
    next:(d)=>{     
      this.loader=false;
      this.info =d;     
    },
    error:(err)=>{
      this.loader =false;
      this.toastr.error("Failed to Accept Application at the moment!");
      }
  });
}



onInputChange2(data:any){

  if(data === ""){
    this.GetQuestion();
  } 

 const search = data.toLowerCase(); // Normalize the input
  this.info = this.info.filter((course: any) =>  
    course.Title.toLowerCase().includes(search) 
  );
}


}
