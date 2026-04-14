import { Component } from '@angular/core';

@Component({
  selector: 'app-student-sidebar',
  templateUrl: './student-sidebar.component.html',
  styleUrls: ['./student-sidebar.component.css']
})
export class StudentSidebarComponent {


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
