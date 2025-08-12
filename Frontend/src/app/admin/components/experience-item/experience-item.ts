import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ISkills } from '../../../models/ISkills';
import { IProject } from '../../../models/IProject';
import { IExperience } from '../../../models/IExperience';

@Component({
  selector: 'app-experience-item',
  imports: [],
  templateUrl: './experience-item.html',
  styleUrl: './experience-item.css',
})
export class ExperienceItem {
  @Input() experience!: IExperience;
  @Input() isActive = false;
  @Output() experienceSelected = new EventEmitter<IExperience>();
  @Output() experienceDeleted = new EventEmitter<IExperience>();

  onExperienceClick() {
    this.experienceSelected.emit(this.experience);
  }

  onDeleteClick(event: Event) {
    event.stopPropagation(); // Prevent triggering the selection
    this.experienceDeleted.emit(this.experience);
  }
}
