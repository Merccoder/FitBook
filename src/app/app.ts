import {Component} from '@angular/core';
import { RouterOutlet,  Routes} from '@angular/router';
import {HeaderComponent} from './header-component';
import {NavComponent} from './nav-component';
import {FooterComponent} from './footer-component';
import {HomeComponent} from './home-component';
import {TrainingsComponent} from './trainings-component';
import {BookingsComponent} from './bookings-component';
import {LoginComponent} from './login-component';
import {RegisterComponent} from './register-component';
import {ContactComponent} from './contact-component';
import {AdminComponent} from './admin-component';
export const routes:Routes=[{path:'',component:HomeComponent},{path:'treningi',component:TrainingsComponent},{path:'rezervacije',component:BookingsComponent},{path:'prijava',component:LoginComponent},{path:'registracija',component:RegisterComponent},{path:'kontakt',component:ContactComponent},{path:'admin',component:AdminComponent},{path:'**',redirectTo:''}];
@Component({selector:'app-root',standalone:true,imports:[HeaderComponent,NavComponent,FooterComponent,RouterOutlet],template:`<app-header/><app-nav/><main><router-outlet/></main><app-footer/>`}) export class AppComponent{}
