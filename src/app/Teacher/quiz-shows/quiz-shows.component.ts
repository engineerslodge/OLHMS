import { Component } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';
import * as XLSX from 'xlsx';
// import *  FileSaver from 'file-saver';

@Component({
  selector: 'app-quiz-shows',
  templateUrl: './quiz-shows.component.html',
  styleUrls: ['./quiz-shows.component.css']
})
export class QuizShowsComponent {
loader:boolean=false;
params:any;
names:any='';
constructor(private sanitizer: DomSanitizer, private apiservices :TeacherServicesService, private toastr : ToastrService, private route : ActivatedRoute){}

    ngOnInit() {
        this.names = localStorage.getItem("teachername");
        this.route.queryParamMap.subscribe(params => {
        const id = params.get('ref');  // note: case-sensitive key 'Id'
        
        if (id) {
          this.params =id;
          this.GetCourseDetails();
         
        }
      });


      this.GetCourseDetails();
      this.GetComments();
      this.Rewards();
    }
    

hide:boolean=false;
     info:any=[];

GetCourseDetails(){
      this.loader =true;
      this.apiservices.GetScores(this.params,localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.info =d;
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
      }
    }); 
  }

 fileName = 'TableExport.xlsx';

  exportTable(): void {
    /* Get the HTML table element by ID */
    let element = document.getElementById('excel-table');

    /* Convert the table to a worksheet */
    const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(element);

    /* Create a new workbook and append the worksheet */
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    /* Save to file */
    XLSX.writeFile(wb, this.fileName);
  }

comments:any=[];
  GetComments(){
      this.loader =true;
      this.apiservices.GetComments(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.comments =d;
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
      }
    }); 
  }

  filterEmojis:any=[];
objects:any=[];
   Rewards(){
      this.loader =true;
      this.apiservices.GetObjects(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.objects =d;      
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
      }
    }); 
  }


FindEmojis(itm: string): string {
  if (!itm) return '';

  const keyword = itm.toLowerCase();

  const filtered = this.objects.filter((course: any) =>
    course.Category.toLowerCase().includes(keyword)
  );

  // Return a string that lists emojis and categories
  return filtered.map((item:any) => `${item.SymbolEmoji} - ${item.Category}`).join(', ');
}




idquiz:any=null;
selectedItem: any = null;

selectBadge(itm: any) { 
  this.selectedItem = itm.Category;
  this.toastr.success('Selected Badge:', itm.Category +' Badge');
  this.hide=true;
}

getId(data:any){
  this.idquiz = data;
}

   UpdateMCQScore(comit:any){
      this.loader =true;
      this.apiservices.UpdateMCQScore(this.idquiz,localStorage.getItem("ohlmstoken"),this.selectedItem,comit).subscribe({
      next:(d)=>{
        this.loader=false;
        this.toastr.success("Feedback and Comment Done!");
        this.GetCourseDetails();
        this.hide=true;
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
      }
    }); 
  }


}
