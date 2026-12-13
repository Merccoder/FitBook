import {Component} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {InfoCardComponent} from './info-card-component';
@Component({selector:'app-admin',standalone:true,imports:[InfoCardComponent,MatFormFieldModule,MatInputModule,MatButtonModule],template:`<h1>Administracija</h1><p>Predogled administratorskega vmesnika brez preverjanja pravic.</p><div class="cards"><app-info-card heading="Treningi" detail="3 vzorčni treningi"/><app-info-card heading="Rezervacije" detail="1 vzorčna rezervacija"/></div><h2>Dodaj termin</h2><form><mat-form-field><mat-label>Ime treninga</mat-label><input matInput></mat-form-field><mat-form-field><mat-label>Datum in čas</mat-label><input matInput type="datetime-local"></mat-form-field><button mat-flat-button type="button" disabled>Shrani</button></form>`}) export class AdminComponent{}
