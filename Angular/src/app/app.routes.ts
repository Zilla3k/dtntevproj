import { Routes } from '@angular/router';
import { AppDepartment } from './department/department';
import { AppEmployee } from './employee/employee';

export const routes: Routes = [
  { path: '', redirectTo: '/department', pathMatch: 'full' },
  { path: 'department', component: AppDepartment },
  { path: 'employee/:departmentId', component: AppEmployee },
  { path: 'employee', component: AppEmployee }
];
