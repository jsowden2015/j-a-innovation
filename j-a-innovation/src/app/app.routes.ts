import { Routes } from '@angular/router';
import { LandingPageComponent } from './landing-page/landing-page.component';

export const routes: Routes = [
  { 
    path: '', 
    component: LandingPageComponent,
  },
  { 
    path: 'zombies', 
    loadChildren: () => import('./zombies/zombies.routes').then(m => m.default)
  }
]; 