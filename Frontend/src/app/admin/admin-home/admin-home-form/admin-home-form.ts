import {
  Component,
  EventEmitter,
  OnInit,
  OnDestroy,
  Output,
  Input,
} from '@angular/core';
import { ProfileCard } from '../../components/profile-card/profile-card';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IUser } from '../../../models/IUser';
import { UserService } from '../../../core/services/user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-home-form',
  imports: [ProfileCard, ReactiveFormsModule, CommonModule],
  templateUrl: './admin-home-form.html',
  styleUrl: './admin-home-form.css',
})
export class AdminHomeForm implements OnInit {
  homeForm!: FormGroup;
  @Input() user!: IUser;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<IUser>();

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getUser().subscribe((res) => {
      this.user = res;
      console.log('on init form', this.user);
      this.homeForm = new FormGroup({
        name: new FormControl(this.user.name, Validators.required),
        title: new FormControl(this.user.title, Validators.required),
        description: new FormControl(
          this.user.description,
          Validators.required
        ),
        aboutMe: new FormControl(this.user.aboutMe, Validators.required),
        image: new FormControl(this.user.image, Validators.required),
      });
    });
  }

  closeDialog() {
    this.close.emit();
  }

  onSave() {
    if (this.homeForm.invalid) return;
    this.user = this.homeForm.value;
    console.log(this.user);
    this.userService.addUser(this.user).subscribe();
    this.save.emit(this.user);
  }

  isInvalid(controlName: string): boolean {
    const control = this.homeForm.get(controlName);
    return (control?.invalid && (control?.touched || control?.dirty)) || false;
  }

  isValid(controlName: string): boolean {
    const control = this.homeForm.get(controlName);
    return (control?.valid && (control?.touched || control?.dirty)) || false;
  }

  getError(controlName: string, controlLabel: string): string {
    const control = this.homeForm.get(controlName);
    if (control?.hasError('required')) {
      return `${controlLabel} is required.`;
    } else if (control?.hasError('minlength')) {
      return `${controlLabel} must be at least ${
        control.getError('minlength').requiredLength
      } characters long.`;
    }
    return '';
  }
}
