import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminHeader } from './admin-header/admin-header';
import { AdminFooter } from './admin-footer/admin-footer';

@Component({
  selector: 'app-admin',
  imports: [RouterOutlet, AdminHeader, AdminFooter],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {}
