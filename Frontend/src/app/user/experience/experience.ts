import { Component, OnInit } from '@angular/core';
import { IExperience } from '../../models/IExperience';
import { ExperienceService } from '../../core/services/experience-service';

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience implements OnInit {
  experiences!: IExperience[];
  constructor(private _experienceService: ExperienceService) {}
  ngOnInit(): void {
    this._experienceService.getAllExperiences().subscribe((data) => {
      this.experiences = data;
      this.experiences.sort((a, b) => b.startYear - a.startYear);
    });
  }
}
