import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IUser } from '../../models/IUser';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private _http: HttpClient) {}
  url = 'http://localhost:3000/user';
  getUser() {
    return this._http.get<IUser>(`${this.url}`);
  }

  addUser(user: IUser) {
    return this._http.post<IUser>(this.url, user);
  }
}
