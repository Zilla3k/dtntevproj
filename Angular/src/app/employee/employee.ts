import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { EmployeeModel } from '../models/employee';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { AsyncPipe } from '@angular/common';
import { DepartmentModel } from '../models/department';

import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee',
  imports: [FormsModule, AsyncPipe],
  templateUrl: './employee.html',
  styleUrls: ['./employee.css']
})

export class AppEmployee implements OnInit {
  route = inject(ActivatedRoute);
  departmentId: number | null = null; 
  employeeTable$?: Observable<EmployeeModel[]>;

  protected readonly title = signal('proj-evo');
  http = inject(HttpClient);
  urlApi  = "http://localhost:5065";
  employee$?: Observable<EmployeeModel[]>; 

  departmentTable$?: Observable<DepartmentModel[]>;
  department$?: Observable<DepartmentModel[]>; 

  findEmployee$?: Observable<EmployeeModel[]>;
  valueFindEmployee: string = "";

  createEmployee$?: Observable<EmployeeModel[]>;
  createEmployee: EmployeeModel = {
    employeeName: '',
    employeeDoc: '',
    departmentId: 0,
    employeeId: '',
    employeePic: ''
  };

  showEditModal = false;
  showDeleteModal = false;
  showCreateModal = false;
  editEmployee: EmployeeModel  = {
    employeeId: '',
    employeeName: '',
    departmentId: 0,
    employeePic: '',
    employeeDoc: '',
  };
  deleteEmployeeVar: EmployeeModel | null = null;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const deptId = params.get('departmentId');
      this.departmentId = deptId ? +deptId : null;
      this.getEmployeesTable();
    });
  }

  onEmployeePicChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        this.createEmployee.employeePic = base64;
      };
      reader.readAsDataURL(file);
    }
  }

  openEditModal(employee: EmployeeModel) {
    this.editEmployee = { ...employee };
    this.showEditModal = true;
  }

  closeEditModal() {
    this.showEditModal = false;
  }

  onEditEmployeePicChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        this.editEmployee.employeePic = base64;
      };
      reader.readAsDataURL(file);
    }
  }

  saveEditEmployee() {
    this.http.patch<any>(`${this.urlApi}/employee/${this.editEmployee.employeeId}`, this.editEmployee)
      .subscribe(() => {
        this.closeEditModal();
        window.location.reload();
      });
  }

  openDeleteModal(employee: EmployeeModel) {
    this.deleteEmployeeVar = employee;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
  }

  confirmDeleteEmployee() {
    if (this.deleteEmployeeVar) {
      this.deleteEmployee(this.deleteEmployeeVar.employeeId);
      this.closeDeleteModal();
    }
  }

  openCreateModal() { this.showCreateModal = true; }

  closeCreateModal() { this.showCreateModal = false; }

  getEmployeesTable() {
    let url = `${this.urlApi}/employee`;
    if (this.departmentId) {
      url = `${this.urlApi}/employee/by-department/${this.departmentId}`;
    }
    this.employeeTable$ = this.http.get<EmployeeModel[]>(url);
  }

  async getEmployees() {
    this.http.get<EmployeeModel[]>(`${this.urlApi}/employee`).subscribe(response => { 
      this.employee$ = new Observable(subscriber => { 
        subscriber.next(response); 
        subscriber.complete(); 
      }); 
    }); 
  }

  findEmployee() {
    if (!this.valueFindEmployee || !this.valueFindEmployee.trim()) {
      this.getEmployeesTable();
      return;
    }
    const body = {
      employeeName: this.valueFindEmployee.trim(),
      departmentId: this.departmentId
    };
    const url = `${this.urlApi}/employee/find`;
    this.employeeTable$ = this.http.post<EmployeeModel[]>(url, body);
  };

  async createEmployeeSubmit() {
    const createEmployee = {
      employeeName: this.createEmployee.employeeName,
      employeeDoc: this.createEmployee.employeeDoc,
      departmentId: this.departmentId,
      employeePic: this.createEmployee.employeePic
    };

    this.http.post<EmployeeModel>(`${this.urlApi}/employee`, createEmployee, { observe: 'response' })
    .subscribe({
      next: resp => {
        if (resp.status === 200) {
          window.location.reload();
        }
      },
      error: err => {
        if (err.status === 409) {
          alert('Employee already exists!');
        } else {
          alert('Error registering employee.');
        }
      }
    });
  }

  async deleteEmployee(employeeId: string) {
    if (!employeeId) {
      alert('Employee ID is required to delete.');
      return;
    }
    this.http.delete<EmployeeModel>(`${this.urlApi}/employee/${employeeId}`)
      .subscribe({
        next: () => {
          this.getEmployees();
          window.location.reload();
        },
        error: () => {
          alert('Error deleting employee.');
        }
      });
  }

  async editEmployeeSubmit() {
    const id = this.editEmployee.employeeId;
    await this.http.patch(`${this.urlApi}/employee/${id}`, this.editEmployee).toPromise();
    this.showEditModal = false;
    this.getEmployeesTable();
  }

  deleteEmployeeSubmit() {
    if (this.deleteEmployeeVar && this.deleteEmployeeVar.employeeId) {
      this.http.delete(`${this.urlApi}/employee/${this.deleteEmployeeVar.employeeId}`)
        .subscribe({
          next: () => {
            this.closeDeleteModal();
            this.getEmployeesTable();
          },
          error: () => {
            alert('Error deleting employee.');
          }
        });
    }
  }
}