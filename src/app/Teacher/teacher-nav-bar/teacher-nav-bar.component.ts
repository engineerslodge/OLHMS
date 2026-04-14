import { Component } from '@angular/core';
import Locals from 'ngx-editor/lib/Locals';

@Component({
  selector: 'app-teacher-nav-bar',
  templateUrl: './teacher-nav-bar.component.html',
  styleUrls: ['./teacher-nav-bar.component.css']
})
export class TeacherNavBarComponent {

name:any;
email:any;
  ngOnInit() {

    this.name  = localStorage.getItem("teachername");
    this.email = localStorage.getItem("email");
  }


   
  LogOut(){
          localStorage.removeItem("teachername");
          localStorage.removeItem("ohlmstoken");
          localStorage.removeItem("email");
          localStorage.removeItem("center");
          localStorage.removeItem("role");    
          localStorage.clear();
          sessionStorage.clear();
          window.location.href="/Login";
  }


}
