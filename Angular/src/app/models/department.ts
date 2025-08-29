import { EmployeeModel } from "./employee";

export interface DepartmentModel {
  departmentId: number,
  departmentName: string,
  departmentAcronym: string,
  employees: EmployeeModel[];
}