import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ISkills } from '../../../models/ISkills';

@Component({
  selector: 'app-skill-item',
  imports: [],
  templateUrl: './skill-item.html',
  styleUrl: './skill-item.css',
})
export class SkillItem {
  @Input() skill!: ISkills;
  @Input() isActive = false;
  @Output() skillSelected = new EventEmitter<ISkills>();
  @Output() skillDeleted = new EventEmitter<ISkills>();

  onSkillClick() {
    this.skillSelected.emit(this.skill);
  }

  onDeleteClick(event: Event) {
    event.stopPropagation(); // Prevent triggering the selection
    this.skillDeleted.emit(this.skill);
  }
}
