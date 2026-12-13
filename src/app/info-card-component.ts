import {Component,  Input} from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {faCheck} from '@fortawesome/free-solid-svg-icons';
@Component({selector:'app-info-card',standalone:true,imports:[MatCardModule,FontAwesomeModule],template:`<mat-card><mat-card-title><fa-icon [icon]="check"/>{{heading}}</mat-card-title><p>{{detail}}</p></mat-card>`}) export class InfoCardComponent{@Input() heading='';@Input() detail='';check=faCheck;}
