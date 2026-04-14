import { Component } from '@angular/core';

@Component({
  selector: 'app-teacher-side-bar',
  templateUrl: './teacher-side-bar.component.html',
  styleUrls: ['./teacher-side-bar.component.css']
})
export class TeacherSideBarComponent {

ngOnInit(){
  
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
