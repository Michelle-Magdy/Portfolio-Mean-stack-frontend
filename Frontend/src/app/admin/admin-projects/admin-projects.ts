import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { AdminProjectsForm } from './admin-projects-form/admin-projects-form';
import { IProject } from '../../models/IProject';
import { ProjectService } from '../../core/services/project-service';
import { ProjectItem } from '../components/project-item/project-item';

@Component({
  selector: 'app-admin-projects',
  standalone: true,
  imports: [ProjectItem, AdminProjectsForm],
  templateUrl: './admin-projects.html',
  styleUrls: ['./admin-projects.css'],
})
export class AdminProjects implements OnInit, OnDestroy {
  projects!: IProject[];
  selectedProject?: IProject;
  isFormVisible = false;
  isSaved = false;

  private projectSub!: Subscription;

  constructor(private _projectS: ProjectService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  ngOnDestroy(): void {
    this.projectSub?.unsubscribe();
  }

  private loadProjects() {
    this.projectSub?.unsubscribe();
    this.projectSub = this._projectS.getAllProjects().subscribe((data) => {
      this.projects = data;
    });
  }

  onProjectSelected(project: IProject) {
    this._projectS.getProjectById(project._id).subscribe((data) => {
      this.selectedProject = data;
      this.isFormVisible = true;
      console.log('Project selected for editing:', data);
      // Show form in edit mode
    });
  }

  onProjectDeleted(project: IProject) {
    this._projectS.deleteProject(project._id).subscribe(() => {
      this._projectS.getAllProjects().subscribe((data) => {
        this.projects = data;
      });
      if (this.selectedProject?._id === project._id) {
        this.closeForm(); // Close if currently editing deleted project
      }
    });
  }

  addNewProject() {
    this.selectedProject = undefined; // Clear selection for add mode
    this.isFormVisible = true; // Show form
  }

  onAddProject(project: IProject) {
    this.loadProjects();
    this.selectedProject = project;
    this.isFormVisible = true;
    console.log('this is admin projects add project', project);
    // Show form in edit mode
    this.isSaved = true; // Reset isSaved state
    setTimeout(() => {
      this.isSaved = false;
    }, 3000);
  }

  closeForm() {
    this.isFormVisible = false;
    this.selectedProject = undefined;
  }

  isProjectActive(projectId: string): boolean {
    return this.selectedProject?._id === projectId;
  }
}
