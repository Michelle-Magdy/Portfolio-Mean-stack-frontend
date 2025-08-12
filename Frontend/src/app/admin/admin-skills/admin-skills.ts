import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';

import { SkillItem } from '../components/skill-item/skill-item';
import { AdminSkillsForm } from './admin-skills-form/admin-skills-form';
import { ISkills } from '../../models/ISkills';
import { SkillService } from '../../core/services/skill-service';

@Component({
  selector: 'app-admin-skills',
  standalone: true,
  imports: [SkillItem, AdminSkillsForm],
  templateUrl: './admin-skills.html',
  styleUrls: ['./admin-skills.css'],
})
export class AdminSkills implements OnInit, OnDestroy {
  skills!: ISkills[];
  selectedSkill?: ISkills;
  isFormVisible = false;
  isSaved = false;

  private skillSub!: Subscription;

  constructor(private _skillS: SkillService) {}

  ngOnInit(): void {
    this.loadSkills();
  }

  ngOnDestroy(): void {
    this.skillSub?.unsubscribe();
  }

  private loadSkills() {
    this.skillSub?.unsubscribe();
    this.skillSub = this._skillS.getAllSkills().subscribe((data) => {
      this.skills = data;
    });
  }

  onSkillSelected(skill: ISkills) {
    this._skillS.getSkillById(skill._id).subscribe((data) => {
      this.selectedSkill = data;
      this.isFormVisible = true; // Show form in edit mode
    });
  }

  onSkillDeleted(skill: ISkills) {
    this._skillS.deleteSkill(skill._id).subscribe(() => {
      this.skills = this.skills.filter((s) => s._id !== skill._id);
      if (this.selectedSkill?._id === skill._id) {
        this.closeForm(); // Close if currently editing deleted skill
      }
    });
  }

  addNewSkill() {
    this.selectedSkill = undefined; // Clear selection for add mode
    this.isFormVisible = true; // Show form
  }

  onAddSkill(skill: ISkills) {
    this.loadSkills();
    this.selectedSkill = skill;
    this.isFormVisible = true;
    console.log('this is admin skills add skill', skill);
    // Show form in edit mode
    this.isSaved = true; // Reset isSaved state
    setTimeout(() => {
      this.isSaved = false;
    }, 3000);
  }

  closeForm() {
    this.isFormVisible = false;
    this.selectedSkill = undefined;
  }

  isSkillActive(skillId: string): boolean {
    return this.selectedSkill?._id === skillId;
  }
}
