import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IMessage } from '../../../models/IMessage';
@Component({
  selector: 'app-message-item',
  imports: [],
  templateUrl: './message-item.html',
  styleUrl: './message-item.css',
})
export class MessageItem {
  @Input() message!: IMessage;
  @Input() isActive = false;
  @Output() messageSelected = new EventEmitter<IMessage>();
  @Output() messageDeleted = new EventEmitter<IMessage>();

  onMessageClick() {
    this.messageSelected.emit(this.message);
  }

  onDeleteClick(event: Event) {
    event.stopPropagation(); // Prevent triggering the selection
    this.messageDeleted.emit(this.message);
  }
}
