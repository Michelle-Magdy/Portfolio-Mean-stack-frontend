import { Component, OnInit } from '@angular/core';
import { ProfileCard } from '../components/profile-card/profile-card';
import { AdminHomeForm } from './admin-home-form/admin-home-form';
import { IUser } from '../../models/IUser';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-admin-home',
  imports: [ProfileCard, AdminHomeForm],
  templateUrl: './admin-home.html',
  styleUrl: './admin-home.css',
})
export class AdminHome implements OnInit {
  constructor(private _userService: UserService) {}
  ngOnInit(): void {
    this._userService.getUser().subscribe((data) => {
      this.user = data;
      console.log('admin home ', this.user);
    });
  }
  isFormVisible = false;
  isSaved = false;
  user!: IUser;

  toggleFormVisibility() {
    this.isFormVisible = !this.isFormVisible;
  }

  onSave(event: IUser) {
    this.user = event;
    this.isFormVisible = false;
    this.isSaved = true;
    setTimeout(() => {
      this.isSaved = false;
    }, 3000);
  }
}
