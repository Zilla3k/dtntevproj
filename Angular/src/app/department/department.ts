import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { DepartmentModel } from '../models/department';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { AsyncPipe, CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-department',
  standalone: true,
  imports: [CommonModule, FormsModule, AsyncPipe, RouterModule],
  templateUrl: './department.html',
  styleUrls: ['./department.css']
})

export class AppDepartment implements OnInit {
  protected readonly title = signal('proj-evo');
  http = inject(HttpClient);
  urlApi  = "http://localhost:5065";
  departmentTable$?: Observable<DepartmentModel[]>;
  department$?: Observable<DepartmentModel[]>; 

  createDepartment: DepartmentModel = {
    departmentId: 0,
    departmentName: '',
    departmentAcronym: '',
    employees: []
  };

  showEditModal = false;
  showDeleteModal = false;
  showCreateModal = false;
  editDepartment: DepartmentModel  = {
    departmentId: 0,
    departmentName: '',
    departmentAcronym: '',
    employees: []
  };

  deleteDepartmentVar: DepartmentModel | null = null;

  ngOnInit(): void {
    this.getDepartmentsTable();
  }

  openEditModal(department: DepartmentModel) {
    this.editDepartment = { ...department };
    this.showEditModal = true;
  }

  closeEditModal() {
    this.showEditModal = false;
  }

  saveEditDepartment() {
    this.http.patch<any>(`${this.urlApi}/department/${this.editDepartment.departmentId}`, this.editDepartment)
      .subscribe(() => {
        this.closeEditModal();
        window.location.reload();
      });
  }

  openDeleteModal(department: DepartmentModel) {
    this.deleteDepartmentVar = department;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
  }

  confirmDeleteDepartment() {
    if (this.deleteDepartmentVar) {
      this.deleteDepartment(this.deleteDepartmentVar.departmentId);
      this.closeDeleteModal();
    }
  }

  getDepartmentsTable() {
    this.http.get<DepartmentModel[]>(`${this.urlApi}/department`).subscribe(response => { 
      this.departmentTable$ = new Observable(subscriber => { 
        subscriber.next(response);
        subscriber.complete(); 
      }); 
    }); 
  } 

  openCreateModal() { this.showCreateModal = true; }
  closeCreateModal() { this.showCreateModal = false; }

  async createDepartmentSubmit() {
    await this.http.post(`${this.urlApi}/department`, this.createDepartment).toPromise();
    this.closeCreateModal();
    this.getDepartmentsTable();
  }

  async deleteDepartment(departmentId: number) {
    if (!departmentId) {
      alert('Department ID is required to delete.');
      return;
    }
    this.http.delete<DepartmentModel>(`${this.urlApi}/department/${departmentId}`)
      .subscribe({
        next: () => {
          this.getDepartmentsTable();
          window.location.reload();
        },
        error: () => {
          alert('Error deleting department.');
        }
      });
  }
}