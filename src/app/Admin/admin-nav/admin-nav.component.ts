import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-nav',
  templateUrl: './admin-nav.component.html',
  styleUrls: ['./admin-nav.component.css']
})
export class AdminNavComponent {

name:any;
email:any;
  ngOnInit() {

    this.name  = localStorage.getItem("adminname");
    this.email = localStorage.getItem("email");
  }


  LogOut(){
    
          localStorage.removeItem("adminname");
          localStorage.removeItem("ohlmstoken");
          localStorage.removeItem("email");
          localStorage.removeItem("center");
          localStorage.removeItem("role");    

          window.location.href="/Login";
  }

}
