import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Skills } from './skills/skills';
import { Experience } from './experience/experience';
import { Projects } from './projects/projects';
import { Contactus } from './contactus/contactus';
import { Header } from './header/header';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-user',
  imports: [
    Header,
    // Home,
    // About,
    // Skills,
    // Experience,
    // Projects,
    // Contactus,
    Footer,
    RouterOutlet,
  ],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {}
