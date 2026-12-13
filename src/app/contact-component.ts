import {Component} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {InfoCardComponent} from './info-card-component';
@Component({selector:'app-contact',standalone:true,imports:[InfoCardComponent,MatFormFieldModule,MatInputModule,MatButtonModule],template:`<h1>O nas in kontakt</h1><app-info-card heading="FitBook" detail="Šolski prototip za rezervacijo fitnes terminov. Kontakt: info@example.com (vzorčni naslov)."/><h2>Kontaktni obrazec</h2><form><mat-form-field><mat-label>E-pošta</mat-label><input matInput type="email"></mat-form-field><mat-form-field><mat-label>Sporočilo</mat-label><textarea matInput></textarea></mat-form-field><button mat-flat-button type="button" disabled>Pošlji</button></form>`}) export class ContactComponent{}
