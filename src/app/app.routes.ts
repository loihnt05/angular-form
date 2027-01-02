import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { RegistrationForm } from './registration-form/registration-form';
import { TemplateRegisterComponent } from './template-register/template-register.component';

export const routes: Routes = [
  { path: '', redirectTo: 'template-register', pathMatch: 'full' },
  { path: 'exercise-1', component: RegistrationForm },
  { path: 'register', component: RegisterComponent },
  { path: 'template-register', component: TemplateRegisterComponent },
];
