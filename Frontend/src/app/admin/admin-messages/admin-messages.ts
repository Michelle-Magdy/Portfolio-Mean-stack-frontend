import { Component, OnInit } from '@angular/core';
import { MessageItem } from '../components/message-item/message-item';
import { IMessage } from '../../models/IMessage';
import { MessageService } from '../../core/services/message.service';

@Component({
  selector: 'app-admin-projects',
  standalone: true,
  imports: [MessageItem],
  templateUrl: './admin-messages.html',
  styleUrls: ['./admin-messages.css'],
})
export class AdminMessage implements OnInit {
  messages!: IMessage[];
  selectedMessage?: IMessage;
  isFormVisible = false;
  isSaved = false;
  isDeleted = false;

  constructor(private _messageService: MessageService) {}

  ngOnInit(): void {
    this._messageService.getAllMessages().subscribe((data) => {
      this.messages = data;
    });
  }

  onMessageSelected(message: IMessage) {
    this.selectedMessage = message;
    this.isFormVisible = true;
  }
  isMessageActive(messageId: string): boolean {
    return this.selectedMessage
      ? this.selectedMessage._id === messageId
      : false;
  }
  onMessageDeleted(message: IMessage) {
    this._messageService.deleteMessage(message._id).subscribe(() => {
      this.messages = this.messages.filter((m) => m._id !== message._id);
    });
    this.selectedMessage = undefined;
    this.isFormVisible = false;
  }
}
