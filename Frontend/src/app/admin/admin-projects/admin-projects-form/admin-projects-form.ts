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
import { IProject } from '../../../models/IProject';
import { ProjectService } from '../../../core/services/project-service';

@Component({
  selector: 'app-admin-projects-form',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './admin-projects-form.html',
  styleUrls: ['./admin-projects-form.css'],
})
export class AdminProjectsForm implements OnInit, OnChanges {
  @Input() project!: IProject;
  @Output() projectAdded = new EventEmitter<IProject>();
  @Output() formClosed = new EventEmitter<void>();

  projectForm!: FormGroup;

  constructor(private _projectS: ProjectService) {}

  get technologiesArray(): FormArray {
    return this.projectForm.get('technologies') as FormArray;
  }

  ngOnInit(): void {
    this.initForm();

    // If project exists initially (first load)
    if (this.project) {
      this.loadProjectData(this.project._id);
    } else {
      this.addTechnology();
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['project'] && !changes['project'].firstChange) {
      // The project input changed after component was initialized
      const newProject: IProject = changes['project'].currentValue;
      if (newProject && newProject._id) {
        this.loadProjectData(newProject._id);
      }
    }
    console.log('on changes');
  }

  private initForm(): void {
    this.projectForm = new FormGroup({
      title: new FormControl('', Validators.required),
      description: new FormControl('', Validators.required),
      technologies: new FormArray([], Validators.required),
      image: new FormControl('', Validators.required),
      liveDemo: new FormControl('', Validators.required),
      github: new FormControl('', Validators.required),
    });
    console.log('init form', this.project);
  }

  private loadProjectData(id: string): void {
    this._projectS.getProjectById(id).subscribe((data) => {
      console.log('Form updated with project:', data);
      this.projectForm.patchValue({
        title: data.title,
        description: data.description,
        image: data.image,
        liveDemo: data.liveDemo,
        github: data.github,
      });
      this.technologiesArray.clear();
      data.technologies.forEach((t: any) => {
        this.technologiesArray.push(new FormControl(t, Validators.required));
      });
    });
  }

  addTechnology(): void {
    this.technologiesArray.push(new FormControl('', Validators.required));
  }

  removeTechnology(index: number): void {
    this.technologiesArray.removeAt(index);
  }

  onSave(): void {
    if (this.projectForm.invalid) return;
    if (this.project) {
      console.log('before update', this.project);

      this._projectS
        .updateProject(this.project._id, this.projectForm.value)
        .subscribe({
          next: (data) => {
            this.projectAdded.emit(data);
            console.log('Project updated:', data);
          },
          error: (error) => {
            console.error('Error updating project:', error);
          },
        });
    } else {
      this._projectS
        .addNewProject(this.projectForm.value)
        .subscribe((created) => {
          this.projectAdded.emit(created);
          console.log('New project added:', this.projectForm.value);
        });
    }
  }

  onCancel(): void {
    this.formClosed.emit();
  }
  getError(controlName: string, controlLabel: string): string {
    const control = this.projectForm.get(controlName);
    if (control?.errors) {
      if (control.errors['required']) {
        return `${controlLabel} is required`;
      }
      if (control.errors['minlength']) {
        return `${controlLabel} must be at least ${control.errors['minlength'].requiredLength} characters long`;
      }
      if (control.errors['maxlength']) {
        return `${controlLabel} cannot be more than ${control.errors['maxlength'].requiredLength} characters long`;
      }
      if (controlName === 'image' && control.errors['pattern']) {
        return `${controlLabel} must be a valid image URL`;
      }
    }
    return '';
  }

  isInvalid(controlName: string): boolean {
    const control = this.projectForm.get(controlName);
    return (control?.invalid && (control?.touched || control?.dirty)) || false;
  }

  isValid(controlName: string): boolean {
    const control = this.projectForm.get(controlName);
    return (control?.valid && (control?.touched || control?.dirty)) || false;
  }
}
