import {Component} from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {faDumbbell} from '@fortawesome/free-solid-svg-icons';
@Component({selector:'app-header',standalone:true,imports:[MatToolbarModule,FontAwesomeModule],template:`<mat-toolbar><fa-icon [icon]="icon"/><span class="brand">FitBook</span></mat-toolbar>`})
export class HeaderComponent{icon=faDumbbell;}
