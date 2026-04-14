import { Component } from '@angular/core';

@Component({
  selector: 'app-student-section',
  templateUrl: './student-section.component.html',
  styleUrls: ['./student-section.component.css']
})
export class StudentSectionComponent {

name:any;
email:any;
class:any;
center:any;
ngOnInit() {
    this.name  = localStorage.getItem("studentname");
    this.email = localStorage.getItem("email");
    this.class = localStorage.getItem("assignedclass");
    this.center = localStorage.getItem("center");
}

}
