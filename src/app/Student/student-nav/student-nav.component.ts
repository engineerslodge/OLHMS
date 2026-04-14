import { Component } from '@angular/core';

@Component({
  selector: 'app-student-nav',
  templateUrl: './student-nav.component.html',
  styleUrls: ['./student-nav.component.css']
})
export class StudentNavComponent {

  name:any;
email:any;
  ngOnInit() {

    this.name  = localStorage.getItem("studentname");
    this.email = localStorage.getItem("email");
  }


   
  LogOut(){
// This clears all key-value pairs from sessionStorage
          sessionStorage.clear();
          localStorage.removeItem("studentname");
          localStorage.removeItem("ohlmstoken");
          localStorage.removeItem("email");
          localStorage.removeItem("center");
          localStorage.removeItem("role");    
          window.location.href="/Login";
  }


}
