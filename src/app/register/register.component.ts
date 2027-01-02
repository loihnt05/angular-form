import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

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
    skills: new FormArray([new FormControl('')]),
  });

  submittedValue: typeof this.registerForm.value | null = null;

  get skills(): FormArray<FormControl<string | null>> {
    return this.registerForm.controls.skills;
  }

  addSkill(): void {
    this.skills.push(new FormControl(''));
  }

  removeSkill(index: number): void {
    this.skills.removeAt(index);
  }

  onSubmit(): void {
    console.log(this.registerForm.value);
    this.submittedValue = { ...this.registerForm.value };
  }

  setTestEmail(): void {
    this.registerForm.controls.email.setValue('test@gmail.com');
  }
}
