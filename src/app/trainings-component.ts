import {Component} from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {TrainingCardComponent} from './training-card-component';
@Component({selector:'app-trainings',standalone:true,imports:[TrainingCardComponent,MatFormFieldModule,MatInputModule],template:`<h1>Treningi</h1><p>Primer ponudbe skupinskih vadb.</p><mat-form-field><mat-label>Iskanje (osnutek)</mat-label><input matInput placeholder="Ime treninga"></mat-form-field><div class="cards"><app-training-card name="Fitnes moč" time="Ponedeljek, 17.00" level="Vse stopnje" description="Vadba za moč."/><app-training-card name="HIIT" time="Sreda, 18.00" level="Napredno" description="Intervalna vadba."/><app-training-card name="Joga" time="Petek, 16.00" level="Začetniki" description="Gibljivost in sprostitev."/></div>`}) export class TrainingsComponent{}
