import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { forkJoin } from 'rxjs';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';
import { StudentApiServicesService } from 'src/app/Shared/student-api-services.service';

@Component({
  selector: 'app-store-product',
  templateUrl: './store-product.component.html',
  styleUrls: ['./store-product.component.css']
})
export class StoreProductComponent {

  
        cartItems:any=[];
        vat :number =0;
        loader:boolean =false;
        show:boolean =false;
        constructor(private route: ActivatedRoute, private router: Router, private toastr:ToastrService, private apiservice: StudentApiServicesService) { }

        name :any =sessionStorage.getItem("ohlmstoken");
        title:any;
        mysubaccount:any='';
        // Initialize all customer information fields with default values
        customername: any = '';          // Default to empty string (or you can use null if you prefer)
        customerLname: any = '';         // Last name
        customeremail: string = '';         // Email address
        customerphone: any = '';         // Phone number
        customeraddress1: any = '';       // Customer address
        customerapartment1: any = '';     // Apartment number (if applicable)
        customerstate1: any = '';         // State
        customercountry1: any = '';       // Country
        customercity1: any = '';          // City
        customerzip1: any = '';           // Zip code
        notes: any = '';                 // Additional notes
        
        checkout:boolean=false;
  
        paymentref:any = '';
  
        ngOnInit(): void {
          this.cartItems = this.apiservice.getCartItems();           
          // Check sessionStorage for customer info
          const storedData = sessionStorage.getItem('myinfo');
          if (storedData) {
            this.datas = JSON.parse(storedData);
            this.customeremail = this.datas.CustomerEmail;//
            this.checkout = true;
          } else {
            this.checkout = false;
            this.datas = null;
          }
        
          this.route.queryParams.subscribe(params => {
            const ref = params['reference'];
            this.paymentref = ref;        
            // Check if the payment reference is NOT null, undefined, or empty
            if (this.paymentref && this.paymentref.trim() !== '') {
              this.MakeVerify(this.paymentref);
            }
          });
  }


  
MakeVerify(ref:any){
    this.loader=true;
    this.apiservice.verifyPayment(ref).subscribe({
      next:(d)=>{
       this.loader=false;
       this.toastr.success("Payment Verification Successful")
       this.MakePayment(d);
      },
      error:(err)=>{
        this.loader=false;
        this.show = false;
        this.toastr.error("Unable to verify Payment!");
        this.toastr.error(err.error.Message);
      }
  });
}


items:any=[];
total:any;
subtotal:number=0;

datas: any = [];
MakePayment(paymentRef: any) {

  this.toastr.info(paymentRef);
  this.loader = true;

  const token = sessionStorage.getItem('ohlmstoken');

  this.cartItems = JSON.parse(sessionStorage.getItem("cartItems") || "[]");


  // STOP if cart is empty
  if (!this.cartItems || this.cartItems.length === 0) {
    this.toastr.error("Cart is empty!");
    this.loader = false;
    return;
  }

  // Build requests list
  const requests = this.cartItems.map((item: any) => {

    const order = {
      token: token,
      OrderID: `${item.Id}-${Date.now()}`,
      OrderType: 'Online Purchase',

      CustomerName: localStorage.getItem("studentname"),
      CustomerPhone: sessionStorage.getItem("studentusername"),
      CustomerEmail: sessionStorage.getItem("center"),
      CustomerAddress: sessionStorage.getItem("class"),

      ProductID: item.Id,
      ProductName: item.product,
      ProductDescription: item.description,
      ProductValue: item.prices,
      ProductQuantity: item.quantity,
      ProductPhotoUrl: item.image,

      PersonalizedMessage: '',
      OrgID: '',
      OrderStatus: 'Paid',
      OrderDate: new Date(),
      PaymentRef: paymentRef,
      PaymentDate: new Date(),
    };

    console.log("Sending order:", order);

    // MUST return observable
    return this.apiservice.CreateOrders(order);
  });

  // Execute backend calls
  forkJoin(requests).subscribe({
    next: () => {

      this.toastr.success('Payment successful');

      sessionStorage.removeItem("discx");
      sessionStorage.removeItem("cartItems");

      sessionStorage.setItem("refpay", paymentRef);
      this.apiservice.setData("Success");

      this.loader = false;
      window.location.href = '/PayStatus?ref=Success';
    },

    error: (err) => {
      console.error("ForkJoin failed:", err);
      this.toastr.error('Error sending requests');
      this.apiservice.setData("Failed");
      this.loader = false;
      window.location.href = '/PayStatus?ref=Failed';
    }
  });
}


   
}


