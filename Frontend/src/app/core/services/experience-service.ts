import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IExperience } from '../../models/IExperience';

@Injectable({
  providedIn: 'root',
})
export class ExperienceService {
  constructor(private _http: HttpClient) {}
  url = 'http://localhost:3000/experience';
  getAllExperiences() {
    return this._http.get<IExperience[]>(`${this.url}`);
  }

  getExperienceById(id: string) {
    return this._http.get<IExperience>(`${this.url}/${id}`);
  }

  addExperience(experience: IExperience) {
    return this._http.post<IExperience>(this.url, experience);
  }

  updateExperience(id: string, experience: IExperience) {
    return this._http.put<IExperience>(`${this.url}/${id}`, experience);
  }

  deleteExperience(id: string) {
    return this._http.delete(`${this.url}/${id}`);
  }
}
