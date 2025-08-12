import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ISkills } from '../../models/ISkills';

@Injectable({
  providedIn: 'root',
})
export class SkillService {
  private url = 'http://localhost:3000/skills';
  constructor(private _http: HttpClient) {}
  getSkillById(id: string): Observable<ISkills> {
    return this._http.get<ISkills>(this.url + '/' + id);
  }
  addNewSkill(skill: ISkills): Observable<ISkills> {
    return this._http.post<ISkills>(this.url, skill);
  }
  updateSkill(id: string, skill: ISkills): Observable<ISkills> {
    return this._http.put<ISkills>(this.url + '/' + id, skill);
  }
  deleteSkill(id: string): Observable<ISkills> {
    return this._http.delete<ISkills>(this.url + '/' + id);
  }
  getAllSkills(): Observable<ISkills[]> {
    return this._http.get<ISkills[]>(this.url);
  }
}
