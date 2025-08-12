import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IUser } from '../../models/IUser';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-admin-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './admin-header.html',
  styleUrl: './admin-header.css',
})
export class AdminHeader implements OnInit {
  user!: IUser;
  constructor(private _userService: UserService) {}
  ngOnInit(): void {
    this._userService.getUser().subscribe((data) => {
      this.user = data;
    });
  }
}
