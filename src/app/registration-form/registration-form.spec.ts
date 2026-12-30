import { TestBed } from '@angular/core/testing';
import { RegistrationForm } from './registration-form';

describe('RegistrationForm', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrationForm],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(RegistrationForm);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render a POST form targeting /register', async () => {
    const fixture = TestBed.createComponent(RegistrationForm);
    await fixture.whenStable();
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;

    expect(form).toBeTruthy();
    expect(form.getAttribute('method')).toBe('POST');
    expect(form.getAttribute('action')).toBe('/register');
  });

  it('should render all required fields with proper types, ids, names, and labels', async () => {
    const fixture = TestBed.createComponent(RegistrationForm);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;

    const fullName = root.querySelector('#fullName') as HTMLInputElement;
    expect(fullName).toBeTruthy();
    expect(fullName.name).toBe('fullName');
    expect(fullName.type).toBe('text');
    expect(fullName.required).toBe(true);
    expect(root.querySelector('label[for="fullName"]')).toBeTruthy();

    const email = root.querySelector('#email') as HTMLInputElement;
    expect(email).toBeTruthy();
    expect(email.name).toBe('email');
    expect(email.type).toBe('email');
    expect(email.required).toBe(true);
    expect(root.querySelector('label[for="email"]')).toBeTruthy();

    const password = root.querySelector('#password') as HTMLInputElement;
    expect(password).toBeTruthy();
    expect(password.name).toBe('password');
    expect(password.type).toBe('password');
    expect(password.required).toBe(false);
    expect(root.querySelector('label[for="password"]')).toBeTruthy();

    const genderInputs = root.querySelectorAll(
      'input[name="gender"]',
    ) as NodeListOf<HTMLInputElement>;
    expect(genderInputs.length).toBe(3);
    genderInputs.forEach((input) => {
      expect(input.type).toBe('radio');
      expect(input.id).toBeTruthy();
      expect(root.querySelector(`label[for="${input.id}"]`)).toBeTruthy();
    });

    const dob = root.querySelector('#dateOfBirth') as HTMLInputElement;
    expect(dob).toBeTruthy();
    expect(dob.name).toBe('dateOfBirth');
    expect(dob.type).toBe('date');
    expect(root.querySelector('label[for="dateOfBirth"]')).toBeTruthy();
  });

  it('should render submit (Register) and reset (Reset) buttons', async () => {
    const fixture = TestBed.createComponent(RegistrationForm);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;

    const submitBtn = root.querySelector('button[type="submit"]') as HTMLButtonElement;
    const resetBtn = root.querySelector('button[type="reset"]') as HTMLButtonElement;

    expect(submitBtn).toBeTruthy();
    expect(submitBtn.textContent?.trim()).toBe('Register');

    expect(resetBtn).toBeTruthy();
    expect(resetBtn.textContent?.trim()).toBe('Reset');
  });

  it('should reset form values when clicking Reset', async () => {
    const fixture = TestBed.createComponent(RegistrationForm);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;

    const fullName = root.querySelector('#fullName') as HTMLInputElement;
    const email = root.querySelector('#email') as HTMLInputElement;
    const resetBtn = root.querySelector('button[type="reset"]') as HTMLButtonElement;

    fullName.value = 'Nguyen Van A';
    email.value = 'a@example.com';

    resetBtn.click();

    expect(fullName.value).toBe('');
    expect(email.value).toBe('');
  });
});
