import { Directive, forwardRef, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[appPasswordMatch][ngModel]',
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => PasswordMatchDirective),
      multi: true,
    },
  ],
})
export class PasswordMatchDirective implements Validator, OnChanges {
  @Input('appPasswordMatch') passwordToMatch = '';

  private onValidatorChange?: () => void;

  validate(control: AbstractControl): ValidationErrors | null {
    const confirmValue = control.value;

    if (!confirmValue) {
      return null;
    }

    return confirmValue === this.passwordToMatch ? null : { passwordMismatch: true };
  }

  registerOnValidatorChange(fn: () => void): void {
    this.onValidatorChange = fn;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('passwordToMatch' in changes && this.onValidatorChange) {
      this.onValidatorChange();
    }
  }
}
