import { Component, OnInit } from '@angular/core';
import { IUser } from '../../models/IUser';
import { UserService } from '../../core/services/user.service';
import { ProfileCard } from '../../admin/components/profile-card/profile-card';

@Component({
  selector: 'app-about',
  imports: [ProfileCard],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  constructor(private _userService: UserService) {}
  user!: IUser;
  ngOnInit(): void {
    this._userService.getUser().subscribe((data) => {
      this.user = data;
    });
  }
}
