import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemplateRegisterComponent } from './template-register.component';

describe('TemplateRegisterComponent', () => {
  let fixture: ComponentFixture<TemplateRegisterComponent>;
  let component: TemplateRegisterComponent;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateRegisterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TemplateRegisterComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  async function setInputValue(selector: string, value: string): Promise<HTMLInputElement> {
    const input = host.querySelector<HTMLInputElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    return input;
  }

  async function selectGender(value: 'male' | 'female' | 'other'): Promise<void> {
    const radio = host.querySelector<HTMLInputElement>(`#tdGender-${value}`)!;
    radio.checked = true;
    radio.dispatchEvent(new Event('change'));
    await fixture.whenStable();
  }

  async function setTerms(checked: boolean): Promise<void> {
    const checkbox = host.querySelector<HTMLInputElement>('#tdTerms')!;
    checkbox.checked = checked;
    checkbox.dispatchEvent(new Event('change'));
    await fixture.whenStable();
  }

  async function fillValidForm(): Promise<void> {
    await setInputValue('#tdFullName', 'Nguyen Van A');
    await selectGender('male');
    await setInputValue('#tdDateOfBirth', '1999-05-15');
    await setInputValue('#tdEmail', 'vana@example.com');
    await setInputValue('#tdPassword', 'secret123');
    await setInputValue('#tdConfirmPassword', 'secret123');
    await setTerms(true);
  }

  it('should disable Register button when the form is initially invalid', () => {
    const submitBtn = host.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    expect(submitBtn.disabled).toBe(true);
  });

  it('should validate Full Name required and minlength 3', async () => {
    await setInputValue('#tdFullName', '');
    expect(host.textContent).toContain('Full Name is required.');

    await setInputValue('#tdFullName', 'Ab');
    expect(host.textContent).toContain('Full Name must be at least 3 characters.');

    await setInputValue('#tdFullName', 'Abc');
    expect(host.textContent).not.toContain('Full Name is required.');
    expect(host.textContent).not.toContain('Full Name must be at least 3 characters.');
  });

  it('should validate Email required and format', async () => {
    await setInputValue('#tdEmail', '');
    expect(host.textContent).toContain('Email is required.');

    await setInputValue('#tdEmail', 'not-an-email');
    expect(host.textContent).toContain('Please enter a valid email address.');

    await setInputValue('#tdEmail', 'user@example.com');
    expect(host.textContent).not.toContain('Please enter a valid email address.');
  });

  it('should validate Password minlength 8 and Confirm Password match via custom directive', async () => {
    await setInputValue('#tdPassword', '1234567');
    expect(host.textContent).toContain('Password must be at least 8 characters.');

    await setInputValue('#tdPassword', '12345678');
    expect(host.textContent).not.toContain('Password must be at least 8 characters.');

    await setInputValue('#tdConfirmPassword', '87654321');
    expect(host.textContent).toContain('Confirm Password must match Password.');

    await setInputValue('#tdConfirmPassword', '12345678');
    expect(host.textContent).not.toContain('Confirm Password must match Password.');

    // Re-validate Confirm Password when Password is edited later
    await setInputValue('#tdPassword', '123456789');
    expect(host.textContent).toContain('Confirm Password must match Password.');
  });

  it('should enable Register when all fields are valid and submit grouped personalInfo data', async () => {
    await fillValidForm();

    const submitBtn = host.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    expect(submitBtn.disabled).toBe(false);

    const form = host.querySelector<HTMLFormElement>('form')!;
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(component.submittedData).toEqual({
      personalInfo: {
        fullName: 'Nguyen Van A',
        gender: 'male',
        dateOfBirth: '1999-05-15',
      },
      email: 'vana@example.com',
      password: 'secret123',
      confirmPassword: 'secret123',
      terms: true,
    });
    expect(host.textContent).toContain('Registration Successful!');
  });

  it('should keep Register disabled if Terms is unchecked or Gender/DOB is missing', async () => {
    await fillValidForm();
    const submitBtn = host.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    expect(submitBtn.disabled).toBe(false);

    await setTerms(false);
    expect(submitBtn.disabled).toBe(true);
    expect(host.textContent).toContain('You must accept the Terms and Conditions.');

    await setTerms(true);
    await setInputValue('#tdDateOfBirth', '');
    expect(submitBtn.disabled).toBe(true);
    expect(host.textContent).toContain('Date of Birth is required.');
  });

  it('should reset the form, validation errors, and submittedData on Reset click', async () => {
    await fillValidForm();

    const form = host.querySelector<HTMLFormElement>('form')!;
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(component.submittedData).not.toBeNull();

    const resetBtn = host.querySelector<HTMLButtonElement>('button[type="button"]')!;
    resetBtn.click();
    await fixture.whenStable();

    expect(component.submittedData).toBeNull();
    expect(component.model).toEqual({
      personalInfo: {
        fullName: '',
        gender: '',
        dateOfBirth: '',
      },
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    });

    const submitBtn = host.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    expect(submitBtn.disabled).toBe(true);
    expect(host.querySelectorAll('.error-message').length).toBe(0);
  });
});
