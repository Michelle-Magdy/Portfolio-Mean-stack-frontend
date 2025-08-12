import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  FormArray,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IExperience } from '../../../models/IExperience';
import { ExperienceService } from '../../../core/services/experience-service';

@Component({
  selector: 'app-admin-experience-form',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './admin-experience-form.html',
  styleUrls: ['./admin-experience-form.css'],
})
export class AdminExperienceForm implements OnInit, OnChanges {
  @Input() experience!: IExperience;
  @Output() experienceAdded = new EventEmitter<IExperience>();
  @Output() formClosed = new EventEmitter<void>();

  experienceForm!: FormGroup;

  constructor(private _experienceS: ExperienceService) {}

  ngOnInit(): void {
    this.initForm();

    // If experience exists initially (first load)
    if (this.experience) {
      this.loadExperienceData(this.experience._id);
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['experience'] && !changes['experience'].firstChange) {
      // The experience input changed after component was initialized
      const newExperience: IExperience = changes['experience'].currentValue;
      if (newExperience && newExperience._id) {
        this.loadExperienceData(newExperience._id);
      }
    }
    console.log('on changes');
  }

  private initForm(): void {
    this.experienceForm = new FormGroup({
      title: new FormControl('', Validators.required),
      description: new FormControl('', Validators.required),
      subtitle: new FormControl('', Validators.required),
      startYear: new FormControl(null, Validators.required),
      endYear: new FormControl(2030, Validators.required),
    });
    console.log('init form', this.experience);
  }

  private loadExperienceData(id: string): void {
    this._experienceS.getExperienceById(id).subscribe((data) => {
      console.log('Form updated with experience:', data);
      this.experienceForm.patchValue({
        title: data.title,
        description: data.description,
        subtitle: data.subtitle,
        startYear: data.startYear,
        endYear: data.endYear,
      });
    });
  }

  onSave(): void {
    if (this.experienceForm.invalid) return;
    if (this.experience) {
      console.log('before update', this.experience);

      this._experienceS
        .updateExperience(this.experience._id, this.experienceForm.value)
        .subscribe({
          next: (data) => {
            this.experienceAdded.emit(data);
            console.log('Experience updated:', data);
          },
          error: (error) => {
            console.error('Error updating experience:', error);
          },
        });
    } else {
      this._experienceS
        .addExperience(this.experienceForm.value)
        .subscribe((created) => {
          this.experienceAdded.emit(created);
          console.log('New experience added:', this.experienceForm.value);
        });
    }
  }

  onCancel(): void {
    this.formClosed.emit();
  }
  getError(controlName: string, controlLabel: string): string {
    const control = this.experienceForm.get(controlName);
    if (control?.hasError('required')) {
      return `${controlLabel} is required.`;
    } else if (control?.hasError('minlength')) {
      return `${controlLabel} must be at least ${
        control.getError('minlength').requiredLength
      } characters long.`;
    } else if (controlName === 'startYear') {
      return `${controlLabel} must be greater than 1900.`;
    }
    return '';
  }
  isInvalid(controlName: string): boolean {
    const control = this.experienceForm.get(controlName);
    return (control?.invalid && (control?.touched || control?.dirty)) || false;
  }

  isValid(controlName: string): boolean {
    const control = this.experienceForm.get(controlName);
    return (control?.valid && (control?.touched || control?.dirty)) || false;
  }
}
