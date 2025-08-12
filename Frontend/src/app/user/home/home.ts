import { Component, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user.service';
import { IUser } from '../../models/IUser';
import { ProfileCard } from '../../admin/components/profile-card/profile-card';

@Component({
  selector: 'app-home',
  imports: [ProfileCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  constructor(private _userService: UserService) {}
  user!: IUser;
  ngOnInit(): void {
    this._userService.getUser().subscribe((data) => {
      this.user = data;
    });
  }
}
