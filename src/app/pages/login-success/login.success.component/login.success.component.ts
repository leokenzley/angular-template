import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login.success.component',
  imports: [],
  templateUrl: './login.success.component.html',
  styleUrl: './login.success.component.scss'
})
export class LoginSuccessComponent {

  constructor(private _router: Router) { 
    this._router.navigate(['']);
  }

}
