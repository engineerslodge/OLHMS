import { HttpClient, HttpEvent, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiservicesService {

   sharedData :any; 
 
  //  readonly apiUrl = 'http://localhost:57998/api/Authentication/';
  //  readonly Admission = 'http://localhost:57998/api/Admission/';

   readonly apiUrl = 'https://backend.ourladyofhopeschools.com/api/Authentication/';
   readonly Admission = 'https://backend.ourladyofhopeschools.com/api/Admission/';
 
 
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


   verifyOTP(email:any,otp:any){
     return this.http.get<any>(this.apiUrl+'verifyOTP?email='+email+'&otp='+otp);
   }
   
   Login(data:any){
     return this.http.post<any>(this.apiUrl+'Loginv1',data);
   }
   

   SendEmail(email:any,msg:any,header:any){
     return this.http.get<any>(this.apiUrl+'SendEmail?form='+email+'&msg='+msg+'&header='+header);
   }
   


   ForgotPassword(data:any){
    return this.http.post<any>(this.apiUrl+'ChangePassword',data);
   }
   
   Register(data:any){
    return this.http.post<any>(this.apiUrl+'Register',data);
   }
   
 
   RequestOTP(email: any) {
   return this.http.get<any>(this.apiUrl + 'RequestOTP?form='+email);
   }

  CreateStudent(data:any){
    return this.http.post<any>(this.Admission+'CreateStudent',data);
  }
 
  GetRegisterByID(token:any,data:any){
    return this.http.get<any>(this.Admission+'GetRegisterByID?studentID='+data+'&token='+token);
  }

  DeleteStudent (id:any, token:any){
   return this.http.get<any>(this.Admission+'DeleteStudent?id='+id+'&token='+token);
  }

  UpdateStudentProfile(data:any){
   return this.http.post<any>(this.Admission+'UpdateStudentProfile',data);
  }

  GetAcademicSetup(token:any){
   return this.http.get<any>(this.Admission+'GetAcademicSetup?token='+token);
  }

  GetYear(token:any){
    return this.http.get<any>(this.Admission+'GetYear?token='+token);
  }

  GetTerm(token:any){
    return this.http.get<any>(this.Admission+'GetTerm?token='+token);
  }
  
   DeleteSetup(token:any,t:any,s:any){
    return this.http.get<any>(this.Admission+'DeleteSetup?token='+token+'&term='+t+'&session='+s);
  }

  InsertSettings(data:any){
   return this.http.post<any>(this.Admission+'InsertSettings',data);
  }

  InsertSessions(data:any){
   return this.http.post<any>(this.Admission+'InsertSessions',data);
  }

  InsertTerm(data:any){
   return this.http.post<any>(this.Admission+'InsertTerm',data);
  }

  GetAllStudents(token:any){  
    return this.http.get<any>(this.Admission+'GetAllStudents?token='+token);
  }
  
  GetClassMetrics(token:any){  
    return this.http.get<any>(this.Admission+'GetClassMetrics?token='+token);
  }
  
  GetCenterMetrics (token:any){
    return this.http.get<any>(this.Admission+'GetCenterMetrics?token='+token);
  }

  DashboardMetrics(token:any){
    return this.http.get<any>(this.Admission+'DashboardMetrics?token='+token);
  }

  GetAllAnnouncements(token:any){
    return this.http.get<any>(this.Admission+'GetAllAnnouncements?token='+token);
  }

  ParentList(token:any){
      return this.http.get<any>(this.Admission+'ParentList?token='+token);  
  }
  
  Password(token:any){
      return this.http.get<any>(this.Admission+'Password?token='+token);  
  }

  Inactive(token:any){
      return this.http.post<any>(this.Admission+'InActive',token);  
  }

  GetComemnts(token:any){
      return this.http.get<any>(this.Admission+'GetComemnts?token='+token);  
  }

  CreateAssignment(token:any){
    return this.http.post<any>(this.Admission+'CreateAssignment',token);  
  }

  GetPromotions(token:any){
    return this.http.get<any>(this.Admission+'GetPromotions?token='+token);  
  }

  GetAssignments(token:any,Class:any){
    return this.http.get<any>(this.Admission+'GetAssignments?token='+token+'&Class='+Class);  
  }

  Submission(data:any){
    return this.http.post<any>(this.Admission+'Submission',data);  
  }

  GetSubmission(token:any,Class:any,Id:any){
    return this.http.get<any>(this.Admission+'GetSubmission?token='+token+'&Class='+Class+'&Id='+Id);  
  }

  GradeReport(token:any,Class:any,Id:any,key:any){
       return this.http.get<any>(this.Admission+'GradeReport?token='+token+'&Class='+Class+'&Id='+Id+'&key='+key);  
 
  }

    finalpromotion(token:any){
    return this.http.get<any>(this.Admission+'finalpromotion?token='+token);  
  }



  schedule(data:any){
    return this.http.post<any>(this.Admission+'schedule',data);  
  }

  DeleteAnnouncement(id:any, token:any){
        return this.http.get<any>(this.Admission+'DeleteAnnouncement?id='+id+'&token='+token);

  }

 

  CreateAnnouncement(data:any){
     return this.http.post<any>(this.Admission+'CreateAnnouncement',data);
  }

  CreateInvoice(data:any){
     return this.http.post<any>(this.Admission+'CreateInvoice',data);
  }

  GetTopInvoices(data:any){
     return this.http.get<any>(this.Admission+'GetTopInvoices?token='+data);   
  }

  DeleteInvoices(id:any, token:any){
  return this.http.get<any>(this.Admission+'DeleteInvoices?id='+id+'&token='+token);
  }

  DeleteBillItems(id:any, token:any){
  return this.http.get<any>(this.Admission+'DeleteBillItems?id='+id+'&token='+token);
  }


  GetAllClasses(data:any){
  return this.http.get<any>(this.Admission+'GetAllClasses?token='+data);   
  }

  PostBillItems(data:any){
  return this.http.post<any>(this.Admission+'PostBillItems',data);   
  }

  GetPostBillItems(data:any){
  return this.http.get<any>(this.Admission+'GetPostBillItems?token='+data);   
  }

  AutoImportInvoice(id:any,inv:any,token:any){
  return this.http.get<any>(this.Admission+'AutoImportInvoice?id='+id+'&inv='+inv+'&token='+token);   
  }

  getImportinvoiceBill(token:any, InvID:any){
  return this.http.get<any>(this.Admission+'getImportinvoiceBill?token='+token+'&InvID='+InvID);   
  }

  ResetBill(token:any, InvID:any){
  return this.http.get<any>(this.Admission+'ResetBill?token='+token+'&InvID='+InvID);   
  }

  StudentDetails(token:any,studentid:any){
    return this.http.get<any>(this.Admission+'StudentDetails?token='+token+'&studentid='+studentid);     
  }


  GetInvoicePayment(token:any,invid:any){
    return this.http.get<any>(this.Admission+'GetInvoicePayment?token='+token+'&invid='+invid);     
  }

  CustomerInvoiceFinder(invid:any){
    return this.http.get<any>(this.Admission+'CustomerInvoiceFinder?invid='+invid);   
  }

  BillItems(invid:any){
    return this.http.get<any>(this.Admission+'BillItems?InvID='+invid);   
  }

  DeleteBillItem(token:any,id:any){
    return this.http.get<any>(this.Admission+'DeleteBillItem?token='+token+'&Id='+id);   
  }

  MarkInvoicePaid(invid:any,amt:any,refs:any){
    return this.http.get<any>(this.Admission+'MarkInvoicePaid?InvID='+invid+'&amt='+amt+'&refs='+refs);   
  }

  CreateStaffLogin(data:any){
    return this.http.post<any>(this.Admission+'CreateStaffLogin',data);    
  }

  CreateStaffLogin2(data:any){
    return this.http.post<any>(this.Admission+'CreateStaffLogin2',data);    
  }

  GetStaffAccount(token:any){
    return this.http.get<any>(this.Admission+'GetStaffAccount?token='+token);   
  }

    GetStaffAccount2(token:any){
    return this.http.get<any>(this.Admission+'GetStaffAccount2?token='+token);   
  }

  DeleteStaff(token:any,id:any){
    return this.http.get<any>(this.Admission+'DeleteStaff?id='+id+'&token='+token);   
  }

  GetProductsList(token:any){
    return this.http.get<any>(this.Admission+'GetProductsList?token='+token);   
  }
  
  DeleteProducts(token:any,id:any){
    return this.http.get<any>(this.Admission+'DeleteProducts?token='+token+'&Id='+id);   
  }

  GetTrans(token:any){
    return this.http.get<any>(this.Admission+'GetTrans?token='+token);   
  }


  UpdateProducts(token:any,id:any,price:any,qty:any){
    return this.http.get<any>(this.Admission+'UpdateProducts?token='+token+'&Id='+id+'&price='+price+'&qty='+qty);   
  }

  CreateStoreProducts(data:any){
  return this.http.post<any>(this.Admission+'CreateStoreProducts',data);   
  }

  UpdatePhoto(data:any){
  return this.http.post<any>(this.Admission+'UpdatePhoto',data);   
  }




  SaveVideo(formData: FormData): Observable<HttpEvent<any>> {
  const request = new HttpRequest('POST', `${this.apiUrl}savephoto`, formData, {
    reportProgress: true,
    // You can set other headers as needed, e.g., Authorization header
  });

  return this.http.request(request);
}


  }