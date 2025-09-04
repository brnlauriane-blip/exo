import { Component } from '@angular/core';

@Component({
  selector: 'app-header', //bonne pratique de mettre app- avant le nom du component
  standalone: true, //fonctionne sans standalone depuis angular 19 et + mais bonne pratique de le mettre
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {}