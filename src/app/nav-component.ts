import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {faDumbbell, faCalendar, faUser, faHouse, faEnvelope, faGear} from '@fortawesome/free-solid-svg-icons';
@Component({selector:'app-nav',standalone:true,imports:[RouterLink,MatButtonModule,FontAwesomeModule],template:`<nav><a mat-button routerLink="/"><fa-icon [icon]="home"/>Domov</a><a mat-button routerLink="/treningi"><fa-icon [icon]="gym"/>Treningi</a><a mat-button routerLink="/rezervacije"><fa-icon [icon]="calendar"/>Rezervacije</a><a mat-button routerLink="/prijava"><fa-icon [icon]="user"/>Prijava</a><a mat-button routerLink="/registracija">Registracija</a><a mat-button routerLink="/kontakt"><fa-icon [icon]="mail"/>Kontakt</a><a mat-button routerLink="/admin"><fa-icon [icon]="gear"/>Admin</a></nav>`})
export class NavComponent{home=faHouse;gym=faDumbbell;calendar=faCalendar;user=faUser;mail=faEnvelope;gear=faGear;}
