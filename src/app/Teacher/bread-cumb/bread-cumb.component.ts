import { Component } from '@angular/core';

@Component({
  selector: 'app-bread-cumb',
  templateUrl: './bread-cumb.component.html',
  styleUrls: ['./bread-cumb.component.css']
})
export class BreadCumbComponent {

name:any;
email:any;
ngOnInit() {
    this.name  = localStorage.getItem("teachername");
    this.email = localStorage.getItem("email");
}

}
