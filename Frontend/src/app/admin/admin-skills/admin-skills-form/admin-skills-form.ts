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
import { SkillService } from '../../../core/services/skill-service';
import { ISkills } from '../../../models/ISkills';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-skills-form',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './admin-skills-form.html',
  styleUrls: ['./admin-skills-form.css'],
})
export class AdminSkillsForm implements OnInit, OnChanges {
  @Input() skill!: ISkills;
  @Output() skillAdded = new EventEmitter<ISkills>();
  @Output() formClosed = new EventEmitter<void>();

  skillForm!: FormGroup;

  constructor(private _skillS: SkillService) {}

  get skillsArray(): FormArray {
    return this.skillForm.get('skills') as FormArray;
  }

  ngOnInit(): void {
    this.initForm();

    // If skill exists initially (first load)
    if (this.skill) {
      this.loadSkillData(this.skill._id);
    } else {
      this.addSkill();
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['skill'] && !changes['skill'].firstChange) {
      // The skill input changed after component was initialized
      const newSkill: ISkills = changes['skill'].currentValue;
      if (newSkill && newSkill._id) {
        this.loadSkillData(newSkill._id);
      }
    }
    console.log('on changes');
  }

  private initForm(): void {
    this.skillForm = new FormGroup({
      title: new FormControl('', Validators.required),
      icon: new FormControl('', Validators.required),
      skills: new FormArray([]),
    });
    console.log('init form', this.skill);
  }

  private loadSkillData(id: string): void {
    this._skillS.getSkillById(id).subscribe((data) => {
      console.log('Form updated with skill:', data);
      this.skillForm.patchValue({
        title: data.title,
        icon: data.icon,
      });
      this.skillsArray.clear();
      data.skills.forEach((s: any) => {
        this.skillsArray.push(this.createSkillGroup(s.title, s.percent));
      });
    });
  }

  createSkillGroup(title = '', percent: number | null = null): FormGroup {
    return new FormGroup({
      title: new FormControl(title, Validators.required),
      percent: new FormControl(percent, [
        Validators.required,
        Validators.min(0),
        Validators.max(100),
      ]),
    });
  }

  addSkill(): void {
    this.skillsArray.push(this.createSkillGroup());
  }

  removeSkill(index: number): void {
    this.skillsArray.removeAt(index);
  }

  onSave(): void {
    if (this.skillForm.invalid) return;
    if (this.skill) {
      console.log('before update', this.skill);

      this._skillS
        .updateSkill(this.skill._id, this.skillForm.value)
        .subscribe(() => {
          this.skillAdded.emit(this.skillForm.value);
          console.log('Skill updated:', this.skillForm.value);
        });
    } else {
      this._skillS.addNewSkill(this.skillForm.value).subscribe((created) => {
        this.skillAdded.emit(created);
        console.log('New skill added:', this.skillForm.value);
      });
    }
  }

  onCancel(): void {
    this.formClosed.emit();
  }

  getError(
    controlPath: string | (string | number)[],
    controlLabel: string
  ): string {
    const control = Array.isArray(controlPath)
      ? this.skillForm.get(controlPath)
      : this.skillForm.get(controlPath);

    if (control?.errors) {
      if (control.errors['required']) {
        return `${controlLabel} is required`;
      }
      if (control.errors['min']) {
        return `${controlLabel} must be at least ${control.errors['min'].min}`;
      }
      if (control.errors['max']) {
        return `${controlLabel} cannot be more than ${control.errors['max'].max}`;
      }
    }
    return '';
  }

  isInvalid(controlPath: string | (string | number)[]): boolean {
    const control = Array.isArray(controlPath)
      ? this.skillForm.get(controlPath)
      : this.skillForm.get(controlPath);
    return (control?.invalid && (control?.touched || control?.dirty)) || false;
  }

  isValid(controlPath: string | (string | number)[]): boolean {
    const control = this.skillForm.get(controlPath);
    return (control?.valid && (control?.touched || control?.dirty)) || false;
  }
}
