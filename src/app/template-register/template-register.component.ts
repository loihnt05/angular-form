import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { PasswordMatchDirective } from './password-match.directive';

export interface RegistrationModel {
  personalInfo: {
    fullName: string;
    gender: '' | 'male' | 'female' | 'other';
    dateOfBirth: string;
  };
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

@Component({
  selector: 'app-template-register',
  standalone: true,
  imports: [FormsModule, JsonPipe, PasswordMatchDirective],
  templateUrl: './template-register.component.html',
  styleUrl: './template-register.component.css',
})
export class TemplateRegisterComponent {
  readonly genderOptions: ReadonlyArray<{ value: 'male' | 'female' | 'other'; label: string }> = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
  ];

  model: RegistrationModel = this.createInitialModel();
  submittedData: RegistrationModel | null = null;

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.submittedData = {
      personalInfo: { ...this.model.personalInfo },
      email: this.model.email,
      password: this.model.password,
      confirmPassword: this.model.confirmPassword,
      terms: this.model.terms,
    };

    console.log('Template-driven Registration Form submitted:', this.submittedData);
  }

  onReset(form: NgForm): void {
    const initialModel = this.createInitialModel();
    this.model = this.createInitialModel();
    form.resetForm(initialModel);
    this.submittedData = null;
  }

  private createInitialModel(): RegistrationModel {
    return {
      personalInfo: {
        fullName: '',
        gender: '',
        dateOfBirth: '',
      },
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    };
  }
}
