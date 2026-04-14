import { Component } from '@angular/core';

@Component({
  selector: 'app-studentbread',
  templateUrl: './studentbread.component.html',
  styleUrls: ['./studentbread.component.css']
})
export class StudentbreadComponent {

  name:any;
  email:any;
  ngOnInit() {
      this.name  = localStorage.getItem("studentname");
      this.email = localStorage.getItem("email");
  }

}
