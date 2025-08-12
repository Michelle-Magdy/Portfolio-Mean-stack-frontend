import { Component, OnInit } from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet,
} from '@angular/router';
import { Home } from '../home/home';
import { About } from '../about/about';
import { Skills } from '../skills/skills';
import { Experience } from '../experience/experience';
import { Projects } from '../projects/projects';
import { Contactus } from '../contactus/contactus';
import { CommonModule } from '@angular/common';
import { IUser } from '../../models/IUser';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    CommonModule,
    RouterLinkActive,
  ],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  user!:IUser;
  constructor(private _userService: UserService) {};
  ngOnInit(): void {
    this._userService.getUser().subscribe((data) => {
      this.user = data;
    });
  }

}
