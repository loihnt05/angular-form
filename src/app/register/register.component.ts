import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  registerForm = new FormGroup({
    fullName: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl(''),
  });

  submittedValue: typeof this.registerForm.value | null = null;

  onSubmit(): void {
    console.log(this.registerForm.value);
    this.submittedValue = { ...this.registerForm.value };
  }

  setTestEmail(): void {
    this.registerForm.controls.email.setValue('test@gmail.com');
  }
}
