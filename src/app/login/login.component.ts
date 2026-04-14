import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ApiservicesService } from '../Shared/apiservices.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
 LoginData : any= [];
  loader : boolean  = false;
  constructor( private apiservices :ApiservicesService, private toastr : ToastrService){}

  ngOnInit(){
    //  this.loader =true;
    sessionStorage.clear();
    localStorage.clear();
  }

  Login(Email: any, password: any) {
    if (Email !== '' && password !== '') { // Check if both email and password are not empty    
      let Data={
        'Email' : Email,
        'Password' : password
      }
      this.loader = true;
      this.apiservices.Login(Data).subscribe({
        next:(d)=>{
          this.LoginData = d;  // data returned from the API abackend 
          let fullname = this.LoginData.map((item: any) => item.Fullname);
          let accesskey = this.LoginData.map((item:any) => item.token);
          let email = this.LoginData.map((item:any) => item.email);
          let Role  =  this.LoginData.map((item:any) => item.role);         
          let center  =  this.LoginData.map((item:any) => item.center);
          let classes  =  this.LoginData.map((item:any) => item.class);
         
          this.loader =false;

          if(Role == "Teacher"){
          // if user ROle is a Customer Account 
          localStorage.setItem("teachername", fullname);
          localStorage.setItem("ohlmstoken", accesskey);
          localStorage.setItem("email", email);
          localStorage.setItem("center", center);
          localStorage.setItem("role", Role);    
          localStorage.setItem("assignedclass", classes);   
          this.loader =false;
         
               window.location.href="/TeacherBoard";
               this.apiservices.safeSuccess("Hello "+fullname + ", Welcome to OLHMS");            
        } 

        else if(Role == "Admin"){
          // if user ROle is a Customer Account 
          localStorage.setItem("adminname", fullname);
          localStorage.setItem("ohlmstoken", accesskey);
          localStorage.setItem("email", email);
          localStorage.setItem("center", center);
          localStorage.setItem("role", Role);    
          this.loader =false;         
          window.location.href="/AdminBoard";
          this.apiservices.safeSuccess("Hello "+fullname + ", Welcome to OLHMS");             
    } 

        else if (Role == "Student"){
              // if user ROle is a Customer Account 
              localStorage.setItem("studentname", fullname);
              localStorage.setItem("ohlmstoken", accesskey);
              localStorage.setItem("email", email);
              localStorage.setItem("center", center);
              localStorage.setItem("role", Role);    
              this.loader =false;
             
              window.location.href="/StudentBoard";
              this.apiservices.safeSuccess("Hello "+fullname + ", Welcome to OHLMS");
             
        }     
      },
        error:(err)=>{
        //  console.log(err);
          this.toastr.error("Failed to verify Credentials");
          this.toastr.error("Account Access Denied!");
          // alert("Error !, " + err.error.Message);
          this.loader =false;
        }
      });
      
    }   
    else {
      this.loader =false;
      this.toastr.error("Invalid Credentials Details"); // Display an "Invalid Credentials Details" message
    }
  }
  
  password: string = '';
  passwordFieldType: string = 'password';

  togglePasswordVisibility(): void {
    this.passwordFieldType = this.passwordFieldType === 'password' ? 'text' : 'password';
  }
  
  SendReq(data:any){
    this.loader =true;
    if (data !=='')
    {    const encodedEmail = encodeURIComponent(data);
     // alert(data);
    this.apiservices.RequestOTP(data).subscribe({
     next:(d)=>{
      // console.log(d);
      this.toastr.success("OTP Sent to Account Email!");
      this.loader =false;
     }, error:(err)=>{
   //   console.log(err);
      this.loader =false;
     }
    });
  } else{
    this.toastr.error("Invalid Email Credentials!");
    this.loader =false;
  }
}

}
