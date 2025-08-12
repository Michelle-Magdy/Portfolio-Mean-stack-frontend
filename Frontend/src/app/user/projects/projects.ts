import { Component, OnInit } from '@angular/core';
import { IProject } from '../../models/IProject';
import { ProjectService } from '../../core/services/project-service';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  projects!: IProject[];
  constructor(private _projectService: ProjectService) {}

  ngOnInit(): void {
    this._projectService.getAllProjects().subscribe((data) => {
      this.projects = data;
      console.log(data);
    });
  }
}
