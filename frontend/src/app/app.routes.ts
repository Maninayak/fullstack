import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DepartmentsComponent } from './departments/departments.component';
import { EmployeesComponent } from './employees/employees.component';
import { ProfileComponent } from './profile/profile.component';
import { SettingsComponent } from './settings/settings.component';
import { AuthLayoutComponent } from './auth/auth-layout.component';
import { SigninComponent } from './auth/signin.component';
import { SignupComponent } from './auth/signup.component';
import { authGuard } from './auth/auth.guard';
import { publicGuard } from './auth/public.guard';
import { AttendanceComponent } from './attendance/attendance';
import { LandingComponent } from './landing.component';

export const routes: Routes = [
  // Redirect root to landing page
  { path: '', redirectTo: 'landing', pathMatch: 'full' },

  // Public landing page
  { path: 'landing', component: LandingComponent, title: 'WorkZen - Welcome' },

  // Authenticated (protected) section
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent, title: 'WorkZen - Dashboard' },
      { path: 'departments', component: DepartmentsComponent, title: 'WorkZen - Departments' },
      { path: 'employees', component: EmployeesComponent, title: 'WorkZen - Employees' },
      { path: 'attendance', component: AttendanceComponent, title: 'WorkZen - Attendance' },
      { path: 'profile', component: ProfileComponent, title: 'WorkZen - Profile' },
      { path: 'settings', component: SettingsComponent, title: 'WorkZen - Settings' }
    ]
  },

  // Sign-in / Sign-up
  {
    path: '',
    component: AuthLayoutComponent,
    canActivate: [publicGuard],
    children: [
      { path: 'signin', component: SigninComponent, title: 'WorkZen - Sign In' },
      { path: 'signup', component: SignupComponent, title: 'WorkZen - Sign Up' }
    ]
  },

  // Wildcard fallback
  { path: '**', redirectTo: 'landing' }
];
