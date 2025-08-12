import { Component, OnInit } from '@angular/core';
import { ProfileCard } from '../components/profile-card/profile-card';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { IUser } from '../../models/IUser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-contactus',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './admin-contactus.html',
  styleUrl: './admin-contactus.css',
})
export class AdminContactus implements OnInit {
  contactForm!: FormGroup;
  user!: IUser;
  isSaved = false;
  constructor(private _userService: UserService) {}
  ngOnInit(): void {
    this._userService.getUser().subscribe((data) => {
      this.user = data;
      this.contactForm = new FormGroup({
        email: new FormControl(this.user.email, [
          Validators.required,
          Validators.email,
          Validators.pattern(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i),
        ]),
        phone: new FormControl(this.user.phone, [
          Validators.required,
          Validators.pattern(/^[0-9]{11}$/),
        ]),
        location: new FormControl(this.user.location, Validators.required),
        socialLinks: new FormGroup({
          github: new FormControl(
            this.user.socialLinks.github,
            Validators.required
          ),
          linkedin: new FormControl(
            this.user.socialLinks.linkedin,
            Validators.required
          ),
        }),
      });
    });
  }

  getError(controlName: string, fieldName: string): string {
    const control = this.contactForm.get(controlName);

    if (control?.hasError('required')) {
      return `${fieldName} is required.`;
    }
    if (control?.hasError('minlength')) {
      return `Minimum length is ${
        control.getError('minlength').requiredLength
      } characters.`;
    }
    if (control?.hasError('email')) {
      return 'Invalid email format.';
    }
    if (control?.hasError('pattern')) {
      if (controlName === 'phone') {
        return 'Phone number must be exactly 11 digits.';
      }
      if (controlName === 'email') {
        return 'Please enter a valid email address.';
      }
    }
    return '';
  }

  onSave() {
    if (this.contactForm.valid) {
      this.user = this.contactForm.value;
      this._userService.addUser(this.user).subscribe();
      console.log('hello', this.user);

      this.isSaved = true;
      setTimeout(() => {
        this.isSaved = false;
      }, 3000);
    }
  }

  isInvalid(controlName: string): boolean {
    const control = this.contactForm.get(controlName);
    return (control?.invalid && (control?.touched || control?.dirty)) || false;
  }

  isValid(controlName: string): boolean {
    const control = this.contactForm.get(controlName);
    return (control?.valid && (control?.touched || control?.dirty)) || false;
  }
}
