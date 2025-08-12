import { Injectable } from '@angular/core';
import { IMessage } from '../../models/IMessage';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  constructor(private _http: HttpClient) {}
  url = 'http://localhost:3000/message';

  sendMessage(message: IMessage): Observable<IMessage> {
    return this._http.post<IMessage>(this.url, message);
  }
  deleteMessage(id: string): Observable<void> {
    return this._http.delete<void>(`${this.url}/${id}`);
  }
  getAllMessages(): Observable<IMessage[]> {
    return this._http.get<IMessage[]>(this.url);
  }
}
