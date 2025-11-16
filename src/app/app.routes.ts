import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { MovieDetailComponent } from './components/movie-detail/movie-detail';
import { ContactoComponent } from './components/contacto/contacto';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'inicio', component: HomeComponent },
  { path: 'detalle/:id', component: MovieDetailComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: '**', redirectTo: 'inicio' },
];
