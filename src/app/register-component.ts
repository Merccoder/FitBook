import {Component} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
@Component({selector:'app-register',standalone:true,imports:[MatCardModule,MatFormFieldModule,MatInputModule,MatButtonModule],template:`<h1>Registracija</h1><form><mat-card><mat-form-field><mat-label>Ime in priimek</mat-label><input matInput></mat-form-field><mat-form-field><mat-label>E-pošta</mat-label><input matInput type="email"></mat-form-field><mat-form-field><mat-label>Geslo</mat-label><input matInput type="password"></mat-form-field><button mat-flat-button type="button" disabled>Registriraj se</button><p>Vizualni osnutek registracije.</p></mat-card></form>`}) export class RegisterComponent{}
