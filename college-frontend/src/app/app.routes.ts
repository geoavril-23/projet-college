import { Routes } from '@angular/router';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { HomeComponent } from './pages/home/home.component';
import { ServicesComponent } from './pages/services/services.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Accueil — Collège Protestant d\'Agbalépédogan' },
  { path: 'a-propos', component: AboutComponent, title: 'À propos — Collège Protestant d\'Agbalépédogan' },
  { path: 'services', component: ServicesComponent, title: 'Services — Collège Protestant d\'Agbalépédogan' },
  { path: 'contact', component: ContactComponent, title: 'Contact — Collège Protestant d\'Agbalépédogan' },
  { path: '**', redirectTo: '' },
];
