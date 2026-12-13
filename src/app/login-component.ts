import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
@Component({selector:'app-login',standalone:true,imports:[MatCardModule,MatFormFieldModule,MatInputModule,MatButtonModule,RouterLink],template:`<h1>Prijava</h1><form><mat-card><mat-form-field><mat-label>E-pošta</mat-label><input matInput type="email"></mat-form-field><mat-form-field><mat-label>Geslo</mat-label><input matInput type="password"></mat-form-field><button mat-flat-button type="button" disabled>Prijavi se</button><a mat-button routerLink="/registracija">Ustvari račun</a><p class="muted">Vizualni osnutek prijave.</p></mat-card></form>`}) export class LoginComponent{}
