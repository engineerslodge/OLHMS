import { Component } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { StudentApiServicesService } from 'src/app/Shared/student-api-services.service';
import { TeacherServicesService } from 'src/app/Shared/teacher-services.service';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-stores-products',
  templateUrl: './stores-products.component.html',
  styleUrls: ['./stores-products.component.css']
})
export class StoresProductsComponent {
loader:boolean=false;


constructor(private studentapi: StudentApiServicesService, private sanitizer: DomSanitizer, private apiservices :TeacherServicesService, private toastr : ToastrService, private route : ActivatedRoute){}



onInputChange(data:any){

    if(data === ""){
      this.ProductCatalougue();
    }
  const search = data.toLowerCase(); // Normalize the input
  this.products = this.products.filter((course: any) =>  
    course.ProductName.toLowerCase().includes(search)
  );

}

ngOnInit(){
  this.ProductCatalougue();
  this.getTotalPrice();
}

products:any=[];
ProductCatalougue(){
 this.loader =true;
      this.studentapi.ProductCatalougue(localStorage.getItem("ohlmstoken")).subscribe({
      next:(d)=>{
        this.loader=false;
        this.products =d;
      },
      error:(err)=>{
        this.loader=false;
        this.toastr.error("Erorr Occurred While saving");
      }
    }); 
}

cartItems:any=[];

 Cart(ProductId:any,ProductName:any, Price:any){
      let data ={
        "Id" : ProductId,
        "product" : ProductName,
        "prices" : Price,
        "quantity" :  1
      }
      this.studentapi.addToCart(data);
      this.getItems();      
      this.getTotalPrice();
      this.toastr.warning("Added to Cart!");
        this.cartItems = this.studentapi.getCartItems();    
        this.getItems();
        this.getTotalPrice();
        this.getTotalItems();

    }



  items:any=[];

  total:any;
 
  getItems(){
    this.items = this.studentapi.getTotalItems();
 }

  removeFromCart(item: any): void {
   this.studentapi.removeFromCart(item);
   this.getTotalItems();
   this.getTotalPrice();
   this.toastr.warning("Removed From Carts");
 }

 getTotalItems() {
   this.items = this.studentapi.getTotalItems();
 }

 subtotal:number=0;

 getTotalPrice() {
   this.total = this.studentapi.getTotalPrice();
   this.subtotal = this.total; 
 }




title:any;
mysubaccount:any='';
// Paystack options setup
customeremail:any='info@ourladyofhopeschools.com';
options = {
  amount: this.subtotal * 100, 
  email: this.customeremail, 
  ref: uuidv4(),
};


updatePaystackOptions() {
  if (this.customeremail) {
    this.options = {
      amount: this.subtotal * 100,  
      email: this.customeremail,     
      ref: uuidv4(),                 
    };
  } else {
    console.error('Email not available when updating Paystack options');
  }
}

Checks(){

    this.subtotal = this.total;
    this.updatePaystackOptions();
}

paymentInit() {
  console.log('Payment initialized');   
}

 // Payment success callback
 paymentDone(ref: any) {
  this.title = 'Payment successful';
  // console.log(this.title, ref);  // Log the payment reference on success
  window.location.href='/PayProcess?reference='+ref.trxref;
  // this.MakePayment(ref.trxref)
}

// Payment failure callback
paymentCancel() {
  console.log('Payment failed');
}


// Start payment process
startPayment() {
 //payment button 
}





}
