import { HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { EditorConfig, ST_BUTTONS } from 'ngx-simple-text-editor';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-school-store',
  templateUrl: './school-store.component.html',
  styleUrls: ['./school-store.component.css']
})
export class SchoolStoreComponent {
 loader:boolean=false;
    loader2:boolean=false;
    name :any;
    email:any;
    currentPage: number = 1;
    pageSize: number = 50;
  
    html : String = '';
    editorContent : string =''; 
    safeEditorContent: SafeHtml ='';
  
    config: EditorConfig = {
      placeholder: 'Type something...',
      buttons: ST_BUTTONS,
    };
  
    store:any=[];
    constructor( private apiservices :ApiservicesService, private toastr : ToastrService){}
     
      ngOnInit() {
        this.name  = localStorage.getItem("adminname");
        this.email = localStorage.getItem("email");
        this.GetStoreProducts();
      }
    

  selectedFile: any | undefined;
  imageurl:any;

    onFileSelected(event: any) {
        this.selectedFile = event.target.files[0];
    }


create(pname: any, pprice: any, ppdescrive: any, pcategory: any, qty: any) {

  // Validate
  if (!pname || !pprice || !ppdescrive || !pcategory || !qty) {
    this.toastr.error("Please Create Product Info");
    return;
  }

  if (!this.selectedFile) {
    this.toastr.error("Please Upload Product Images");
    return;
  }

  this.loader2 = true; // turn loader ON only once

  const formData2 = new FormData();
  formData2.append('image', this.selectedFile);

  // STEP 1: Upload Image
  this.apiservices.SaveVideo(formData2).subscribe({
    next: (event: any) => {

      // Track upload progress (DO NOT stop loader here)
      if (event.type === HttpEventType.UploadProgress) {
        const progress = Math.round((100 * event.loaded) / event.total);
        console.log(`Upload progress: ${progress}%`);
      }

      // When upload completes
      if (event.type === HttpEventType.Response) {

        this.imageurl = event.body;

        // Prepare product payload
        const payload = {
          token: localStorage.getItem("ohlmstoken"),
          ProductName: pname,
          Description: ppdescrive,
          Price: pprice,
          Category: pcategory,
          imageurl: this.imageurl,
          StockQuantity: qty
        };

        // STEP 2: Save Product Info
        this.apiservices.CreateStoreProducts(payload).subscribe({
          next: () => {
            this.loader2 = false;
            this.GetStoreProducts();
            this.toastr.success("Action Completed!");
          },
          error: () => {
            this.loader2 = false;
            this.apiservices.safeError("Error Occurred While Completing Data Records!");
          }
        });
      }
    },

    error: (err: any) => {
      this.loader2 = false;
      this.toastr.error(err.error?.message || "Image upload failed");
    }
  });

}



  GetStoreProducts(){
     this.loader=true;
        this.apiservices.GetProductsList(localStorage.getItem("ohlmstoken")).subscribe({
        next:(d)=>{
                this.loader=false;
                this.store=d;
                this.loader=false;              
        },
        error:(err)=>{
                this.loader=false;
                this.apiservices.safeError("Erorr Occurred While Fetching Data!");
                console.log(err);
              }
          });
  }


onInputChange2(data: any) {
  if (data === "") {
    this.GetStoreProducts();
    return; // Stop here if input is empty
  }

  const search = data.toLowerCase(); // Normalize the input

  this.store = this.store.filter((course: any) =>  
    course.ProductName.toLowerCase().includes(search) ||  course.Category.toLowerCase().includes(search)
  );
}

deleteID:any;
logs(data:any){
this.deleteID =data;
}

storeR:any=[];
logs2(data:any){
this.storeR =data;
}

Delete(){
      this.loader2=true;
      this.apiservices.DeleteProducts(localStorage.getItem("ohlmstoken"),this.deleteID).subscribe({
      next:(d)=>{
        this.loader2=false;
        this.toastr.success("Product Deleted Successfully!")
        this.GetStoreProducts();
      },
      error:(err)=>{
        this.loader2=false;
        this.toastr.error("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });
}

UpdatePay(data:any,qty:any){

  if(data === "" || qty === ""){
    this.toastr.error("provide qty details")
    return;
  }
  this.loader2=true;
      this.apiservices.UpdateProducts(localStorage.getItem("ohlmstoken"),this.storeR.ProductId,data,qty).subscribe({
      next:(d)=>{
        this.loader2=false;
        this.toastr.success("Product Updated Successfully!")
        this.GetStoreProducts();
      },
      error:(err)=>{
        this.loader2=false;
        this.toastr.error("Erorr Occurred While Fetching Data!");
        console.log(err);
      }
  });

}



}
