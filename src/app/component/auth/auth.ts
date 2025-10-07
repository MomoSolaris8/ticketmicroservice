import { Component } from '@angular/core';
import { RouterLink,RouterOutlet,RouterLinkActive } from '@angular/router';


@Component({
  selector: 'app-auth',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './auth.html',
  styleUrl: './auth.css'
})
export class Auth {

}
