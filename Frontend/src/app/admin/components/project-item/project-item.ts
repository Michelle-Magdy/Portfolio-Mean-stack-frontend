import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ISkills } from '../../../models/ISkills';
import { IProject } from '../../../models/IProject';

@Component({
  selector: 'app-project-item',
  imports: [],
  templateUrl: './project-item.html',
  styleUrl: './project-item.css',
})
export class ProjectItem {
  @Input() project!: IProject;
  @Input() isActive = false;
  @Output() projectSelected = new EventEmitter<IProject>();
  @Output() projectDeleted = new EventEmitter<IProject>();

  onProjectClick() {
    this.projectSelected.emit(this.project);
  }

  onDeleteClick(event: Event) {
    event.stopPropagation(); // Prevent triggering the selection
    this.projectDeleted.emit(this.project);
  }
}
