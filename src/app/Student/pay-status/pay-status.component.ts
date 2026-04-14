import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiservicesService } from 'src/app/Shared/apiservices.service';

@Component({
  selector: 'app-pay-status',
  templateUrl: './pay-status.component.html',
  styleUrls: ['./pay-status.component.css']
})
export class PayStatusComponent {

  trf:any;
show: boolean =false;
loader:boolean =false;
paramValue:any;
constructor(private apiservices:ApiservicesService,private route: ActivatedRoute){}
infoData:any=[];
ngOnInit(){

  const storedCartItems = sessionStorage.getItem('info');
  if (storedCartItems) {
    this.infoData = JSON.parse(storedCartItems);
  }

  this.route.queryParams.subscribe(params => {
    const category = params['ref'];  // "electronics"
    this.paramValue = category;
 
const report = this.paramValue;
if(report === "Success")
{
this.trf = sessionStorage.getItem("refpay");
this.whatsappLink = this.generateWhatsAppLink(this.trf,this.infoData.Phone1);

this.show =true;
}
else{
  this.show =false;
}



  });

}

whatsappLink:any;

generateWhatsAppLink(ref: string, phoneNumber: string): string {
  const message = `Hi, I’m ready to finalize the delivery for my order.\n\nOrder Reference: ${ref}\nView Order Details: https://sellarhq.com/VerifyPayment?ref=${ref}`;
  const encodedMessage = encodeURIComponent(message);
  return `https://api.whatsapp.com/send?phone=234${phoneNumber}&text=${encodedMessage}`;
}


}
