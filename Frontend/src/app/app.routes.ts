import { Routes } from '@angular/router';
import { User } from './user/user';
import { Home } from './user/home/home';
import { Skills } from './user/skills/skills';
import { Experience } from './user/experience/experience';
import { Contactus } from './user/contactus/contactus';
import { About } from './user/about/about';
import { Projects } from './user/projects/projects';
import { Notfound } from './notfound/notfound';
import { Admin } from './admin/admin';
import { AdminHome } from './admin/admin-home/admin-home';
import { AdminProjects } from './admin/admin-projects/admin-projects';
import { AdminContactus } from './admin/admin-contactus/admin-contactus';
import { AdminExperience } from './admin/admin-experience/admin-experience';
import { AdminSkills } from './admin/admin-skills/admin-skills';
import { AdminMessage } from './admin/admin-messages/admin-messages';

export const routes: Routes = [
  {
    path: '',
    component: User,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'skills', component: Skills },
      { path: 'experience', component: Experience },
      { path: 'contact-us', component: Contactus },
      { path: 'about-us', component: About },
      { path: 'projects', component: Projects },
    ],
  },
  {
    path: 'admin',
    component: Admin,
    children: [
      { path: '', redirectTo: 'admin-home', pathMatch: 'full' },
      { path: 'admin-home', component: AdminHome },
      { path: 'admin-skills', component: AdminSkills },
      { path: 'admin-experience', component: AdminExperience },
      { path: 'admin-contact-us', component: AdminContactus },
      { path: 'admin-projects', component: AdminProjects },
      { path: 'admin-messages', component: AdminMessage },
    ],
  },
  { path: '**', component: Notfound },
];
