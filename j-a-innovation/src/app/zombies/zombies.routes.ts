import { Route } from '@angular/router';
import { ZombiesComponent } from './zombies.component';

const routes: Route[] = [
  {
    path: '',
    component: ZombiesComponent
  },
  {
    path: 'classified',
    loadComponent: () => import('./classified/classified.component').then(m => m.ClassifiedComponent)
  }
];

export default routes; 