import { Component, OnInit } from '@angular/core';
import { IUser } from '../../models/IUser';
import { UserService } from '../../core/services/user.service';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IMessage } from '../../models/IMessage';
import { MessageService } from '../../core/services/message.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contactus',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contactus.html',
  styleUrl: './contactus.css',
  providers: [MessageService],
})
export class Contactus implements OnInit {
  user!: IUser;
  contactForm!: FormGroup;
  message!: IMessage;
  isSent = false;

  constructor(
    private _userService: UserService,
    private _messageService: MessageService
  ) {}

  ngOnInit(): void {
    this._userService.getUser().subscribe((data) => {
      this.user = data;
      console.log(data);
    });
    this.contactForm = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      subject: new FormControl('', Validators.required),
      message: new FormControl('', Validators.required),
    });
  }

  onSubmit() {
    if (this.contactForm.invalid) return;
    this.message = this.contactForm.value;
    this._messageService.sendMessage(this.message).subscribe({
      next: (response) => {
        console.log('Message sent successfully:', response);
        this.contactForm.reset();
      },
      error: (error) => {
        console.error('Error sending message:', error);
      },
    });
    this.isSent = true;
    setTimeout(() => {
      this.isSent = false;
    }, 3000);
  }
  isValid(controlName: string): boolean {
    const control = this.contactForm.get(controlName);
    return (control?.valid && (control?.touched || control?.dirty)) || false;
  }

  isInvalid(controlName: string): boolean {
    const control = this.contactForm.get(controlName);
    return (control?.invalid && (control?.touched || control?.dirty)) || false;
  }

  getError(controlName: string): string {
    const control = this.contactForm.get(controlName);
    if (control?.hasError('required')) {
      return 'This field is required';
    }
    if (control?.hasError('email')) {
      return 'Invalid email address';
    }
    return '';
  }
}
