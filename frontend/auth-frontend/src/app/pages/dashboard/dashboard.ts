import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})

export class Dashboard {
  fullName = "Paras Shelar";
  enteredEmail = "parasshelar@gmail.com";
  enteredPassword = "paras1234";
  accountStatus = "active";

}
