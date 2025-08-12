import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IProject } from '../../models/IProject';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private url = 'http://localhost:3000/projects';
  constructor(private _http: HttpClient) {}
  getProjectById(id: string): Observable<IProject> {
    return this._http.get<IProject>(`${this.url}/${id}`);
  }
  addNewProject(project: IProject): Observable<IProject> {
    return this._http.post<IProject>(this.url, project);
  }
  updateProject(_id: string, project: IProject): Observable<IProject> {
    console.log(_id, project);

    return this._http.put<IProject>(`${this.url}/${_id}`, project);
  }
  deleteProject(id: string): Observable<void> {
    return this._http.delete<void>(`${this.url}/${id}`);
  }
  getAllProjects(): Observable<IProject[]> {
    return this._http.get<IProject[]>(this.url);
  }

  getAllProjectTechnologies(projectId: string): Observable<string[]> {
    return this._http.get<string[]>(`${this.url}/${projectId}/technologies`);
  }

  deleteProjectTechnology(projectId: string, techId: string): Observable<void> {
    return this._http.delete<void>(
      `${this.url}/${projectId}/technologies/${techId}`
    );
  }
  addProjectTechnology(
    projectId: string,
    technology: string
  ): Observable<void> {
    return this._http.post<void>(`${this.url}/${projectId}/technologies`, {
      technology,
    });
  }
}
