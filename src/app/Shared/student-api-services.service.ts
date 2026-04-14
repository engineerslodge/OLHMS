import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class StudentApiServicesService {

 sharedData :any; 
 
  //  readonly apiUrl = 'http://localhost:57998/api/Student/';

     readonly apiUrl = 'https://backend.ourladyofhopeschools.com/api/Student/';

 
 
   constructor(private http : HttpClient, private toastr : ToastrService) { }
 
 safeSuccess(message: string, title?: string, timeout = 7000) {
    const ref = this.toastr.success(message, title);
    setTimeout(() => {
      this.toastr.clear(ref.toastId);
    }, timeout);
  }
  
  safeError(message: string, title?: string, timeout = 7000) {
    const ref = this.toastr.error(message, title);
    setTimeout(() => {
      this.toastr.clear(ref.toastId);
    }, timeout);
  }

   safeWarning(message: string, title?: string, timeout = 7000) {
    const ref = this.toastr.warning(message, title);
    setTimeout(() => {
      this.toastr.clear(ref.toastId);
    }, timeout);
  }


   GetAcademicSetup(data:any){
     return this.http.get<any>(this.apiUrl+'GetAcademicSetup?token='+data);
   }
      
   GetStudentInfo(token:any){
     return this.http.get<any>(this.apiUrl+'GetStudentInfo?token='+token);

   }


   GetRandomCourses(token:any,classes:any){
     return this.http.get<any>(this.apiUrl+'GetRandomCourses?token='+token+'&classr='+classes);

   }

    getScoreResult(token:any, session:any, term:any){
      return this.http.get<any>(this.apiUrl+'getScoreResult?token='+token+'&session='+session+'&term='+term);
    }
   
    GetReportCard(token:any){
      return this.http.get<any>(this.apiUrl+'GetReportCard?token='+token);
    }
    
    ProductCatalougue(token:any){
      return this.http.get<any>(this.apiUrl+'ProductCatalougue?token='+token);
    }

      private cartItems: any[] = [];


  getCartItems(): any[] {
    return this.cartItems;
  }
  
  addToCart(item: any): void {
    // Add item to cart
    this.cartItems.push(item);  
    // Save the updated cart to sessionStorage
    sessionStorage.setItem('cartItems', JSON.stringify(this.cartItems)); 

  }
  
  removeFromCart(item: any): void {
    const index = this.cartItems.indexOf(item);
    if (index !== -1) {
      this.cartItems.splice(index, 1);
  
      // Save the updated cart to sessionStorage
      sessionStorage.setItem('cartItems', JSON.stringify(this.cartItems));
    }
  }
  
  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => total + (item.prices * item.quantity), 0);
  }
  
  getTotalItems(): number {
    return this.cartItems.length;
  }


    GetVideos(token:any){
      return this.http.get<any>(this.apiUrl+'GetVideos?token='+token);   
    }
  

    
  verifyPayment(data:any){
    return this.http.get<any>(this.apiUrl+'verify?reference='+data);
  }

CreateOrders(data:any){
return this.http.post<any>(this.apiUrl+'CreateOrders',data);   
}


GetTrans(token:any,Id:any){
return this.http.get<any>(this.apiUrl+'GetTrans?token='+token+'&Id='+Id);
}

GetTrans2(token:any,Id:any){
return this.http.get<any>(this.apiUrl+'GetTrans2?token='+token+'&Id='+Id);
}


  
  setData(data: any): void {
    this.sharedData = data;
  }
  
  getData(): any {
    return this.sharedData;
  }
  


}
