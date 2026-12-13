import {Component} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {InfoCardComponent} from './info-card-component';
@Component({selector:'app-bookings',standalone:true,imports:[InfoCardComponent,MatCardModule,MatButtonModule],template:`<h1>Moje rezervacije</h1><p>Statični primer rezerviranega termina.</p><mat-card><mat-card-title>Fitnes moč</mat-card-title><p>Ponedeljek ob 17.00 · Potrjeno (primer)</p><button mat-stroked-button disabled>Odpovej rezervacijo</button></mat-card><h2>Informacije</h2><app-info-card heading="Pravila rezervacij" detail="Termin bo mogoče odpovedati pred začetkom vadbe."/>`}) export class BookingsComponent{}
