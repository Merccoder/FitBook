import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {TrainingCardComponent} from './training-card-component';
import {InfoCardComponent} from './info-card-component';
@Component({selector:'app-home',standalone:true,imports:[TrainingCardComponent,InfoCardComponent,MatButtonModule,RouterLink],template:`<section class="hero"><p>TVOJ FITNES. TVOJ TERMIN.</p><h1>Treniraj po svojem urniku.</h1><p>Odkrij skupinske treninge in načrtuj svoj naslednji obisk.</p><a mat-flat-button routerLink="/treningi">Razišči treninge</a></section><h2>Priljubljeni treningi</h2><div class="cards"><app-training-card name="Fitnes moč" time="Ponedeljek, 17.00" level="Vse stopnje" description="Vadba za moč in stabilnost."/><app-training-card name="HIIT" time="Sreda, 18.00" level="Napredno" description="Intenzivna intervalna vadba."/></div><h2>Zakaj FitBook?</h2><div class="cards"><app-info-card heading="Enostaven pregled" detail="Vsi termini na enem mestu."/><app-info-card heading="Prilagodljiv urnik" detail="Izberi trening, ki ti ustreza."/></div>`}) export class HomeComponent{}
