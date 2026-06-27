import { Routes } from '@angular/router';

import { LoginComponent } from './login/login';
import { LayoutComponent } from './layout/layout';
import { DashboardComponent } from './dashboard/dashboard';
import { UserListComponent } from './user-list/user-list';
import { AddUser } from './add-user/add-user';
import { EditUser } from './edit-user/edit-user';

export const routes: Routes = [

  {
    path: '',
    component: LoginComponent
  },

  {
    path: '',
    component: LayoutComponent,

    children: [

      {
        path: 'dashboard',
        component: DashboardComponent
      },

      {
        path: 'users',
        component: UserListComponent
      },

      {
        path: 'add-user',
        component: AddUser
      },

      {
        path: 'edit-user/:id',
        component: EditUser
      }

    ]

  },

  {
    path: '**',
    redirectTo: ''
  }

];
