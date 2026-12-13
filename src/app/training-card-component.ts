import {Component,  Input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatChipsModule} from '@angular/material/chips';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {faClock} from '@fortawesome/free-solid-svg-icons';
@Component({selector:'app-training-card',standalone:true,imports:[MatCardModule,MatButtonModule,MatChipsModule,FontAwesomeModule,RouterLink],template:`<mat-card><mat-card-title>{{name}}</mat-card-title><p><fa-icon [icon]="clock"/>{{time}}</p><mat-chip-set><mat-chip>{{level}}</mat-chip></mat-chip-set><p>{{description}}</p><a mat-flat-button routerLink="/rezervacije">Rezervacije</a></mat-card>`}) export class TrainingCardComponent{@Input() name='';@Input() time='';@Input() level='';@Input() description='';clock=faClock;}
