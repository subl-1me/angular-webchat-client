import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup, FormControl, Validators } from '@angular/forms';

// Icons
import { faMessage } from '@fortawesome/free-solid-svg-icons';

import { User } from 'src/app/shared/models/user.model';
import { RegisterService } from '../data-access/register.service';

@Component({
  selector: 'app-register-page',
  templateUrl: './register-page.component.html',
  styleUrls: ['./register-page.component.css'],
})
export class RegisterPageComponent implements OnInit {
  public serviceErrorMessage: string;
  public isFormLoading: boolean;
  public passwordMatch: boolean = false;
  public isTypingPassword: boolean = false;

  public registerForm: FormGroup = new FormGroup({
    username: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
    confirmPassword: new FormControl('', [Validators.required]),
  });

  // Icons
  faMessage = faMessage;

  public user: User = { username: '', password: '', email: '' };

  constructor(
    private registerService: RegisterService,
    private router: Router,
  ) {
    this.serviceErrorMessage = '';
    this.isFormLoading = false;
  }

  ngOnInit(): void {}

  public register(): void {
    if (this.formHasErrors()) return;

    this.user = this.registerForm.value;
    this.isFormLoading = true;

    this.registerService.register(this.user).subscribe((response) => {
      this.isFormLoading = false;
      if (response.errorCode || response.status === 'error') {
        this.serviceErrorMessage = response.message;
        return;
      }

      // save temporally new username to place it in login form
      localStorage.setItem('tempUsernameLoginAux', this.user.username);
      this.router.navigate(['/login']);
    });
  }

  public checkEmailPattern(): void {}

  public doesPasswordMatch(): boolean {
    return (
      this.registerForm.controls['password'].value ===
      this.registerForm.controls['confirmPassword'].value
    );
  }

  private formHasErrors(): boolean {
    if (this.registerForm.invalid) {
      this.serviceErrorMessage = 'All fields are required.';
      return true;
    }

    this.serviceErrorMessage = '';
    return false;
  }
}
