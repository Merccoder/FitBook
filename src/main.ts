import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter} from '@angular/router';
import {provideAnimationsAsync} from '@angular/platform-browser/animations/async';
import {AppComponent, routes} from './app/app';
bootstrapApplication(AppComponent,{providers:[provideRouter(routes),provideAnimationsAsync()]}).catch(console.error);
