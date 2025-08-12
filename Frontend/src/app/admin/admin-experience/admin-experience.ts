import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { ProjectService } from '../../core/services/project-service';
import { AdminExperienceForm } from './admin-experience-form/admin-experience-form';
import { ExperienceItem } from '../components/experience-item/experience-item';
import { IExperience } from '../../models/IExperience';
import { ExperienceService } from '../../core/services/experience-service';
import { IProject } from '../../models/IProject';

@Component({
  selector: 'app-admin-experience',
  standalone: true,
  imports: [ExperienceItem, AdminExperienceForm],
  templateUrl: './admin-experience.html',
  styleUrls: ['./admin-experience.css'],
})
export class AdminExperience implements OnInit, OnDestroy {
  experiences!: IExperience[];
  selectedExperience?: IExperience;
  isFormVisible = false;
  isSaved = false;

  private experienceSub!: Subscription;

  constructor(private _experienceS: ExperienceService) {}

  ngOnInit(): void {
    this.loadExperiences();
  }

  ngOnDestroy(): void {
    this.experienceSub?.unsubscribe();
  }

  private loadExperiences() {
    this.experienceSub?.unsubscribe();
    this.experienceSub = this._experienceS
      .getAllExperiences()
      .subscribe((data) => {
        this.experiences = data;
      });
  }

  onExperienceSelected(experience: IExperience) {
    this._experienceS.getExperienceById(experience._id).subscribe((data) => {
      this.selectedExperience = data;
      this.isFormVisible = true;
      console.log('Project selected for editing:', data);
      // Show form in edit mode
    });
  }

  onExperienceDeleted(experience: IExperience) {
    this._experienceS.deleteExperience(experience._id).subscribe(() => {
      this._experienceS.getAllExperiences().subscribe((data) => {
        this.experiences = data;
      });
      if (this.selectedExperience?._id === experience._id) {
        this.closeForm(); // Close if currently editing deleted experience
      }
    });
  }

  addNewExperience() {
    this.selectedExperience = undefined; // Clear selection for add mode
    this.isFormVisible = true; // Show form
  }

  onAddExperience(experience: IExperience) {
    this.loadExperiences();
    this.selectedExperience = experience;
    this.isFormVisible = true;
    console.log('this is admin experiences add experience', experience);
    // Show form in edit mode
    this.isSaved = true; // Reset isSaved state
    setTimeout(() => {
      this.isSaved = false;
    }, 3000);
  }

  closeForm() {
    this.isFormVisible = false;
    this.selectedExperience = undefined;
  }

  isExperienceActive(experienceId: string): boolean {
    return this.selectedExperience?._id === experienceId;
  }
}
