import { Component, OnInit } from '@angular/core';
import { ISkills } from '../../models/ISkills';
import { SkillService } from '../../core/services/skill-service';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  constructor(private _skillService: SkillService) {}
  skillsArray!: ISkills[];
  ngOnInit(): void {
    this._skillService.getAllSkills().subscribe((data) => {
      this.skillsArray = data;
      console.log(data);
    });
  }
}
