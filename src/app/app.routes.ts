import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { RegistrationForm } from './registration-form/registration-form';

export const routes: Routes = [
  { path: '', redirectTo: 'register', pathMatch: 'full' },
  { path: 'exercise-1', component: RegistrationForm },
  { path: 'register', component: RegisterComponent },
];
